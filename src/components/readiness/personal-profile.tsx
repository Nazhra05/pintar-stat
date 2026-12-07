"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useState,
  useSyncExternalStore,
  useTransition,
  type ChangeEvent,
} from "react";
import { updatePersonalProfileAction } from "@/app/saya/actions";
import {
  moduleHrefFor,
  ROLE_TIERS,
  type RoleTierNumber,
} from "@/domain/assessment/diagnostic-router";
import type {
  PersonalMasterySummary,
  PersonalModuleStatusLabel,
} from "@/domain/readiness/readiness-telemetry";
import {
  createLocalLearningStore,
  exportVerificationPacket,
  parseVerificationPacket,
  type OfflineLearningState,
} from "@/infrastructure/offline/local-store";
import "./readiness.css";

export interface PersonalProfileProps {
  userId: string;
  fullName: string;
  opdName: string;
  initialRoleTier: RoleTierNumber;
  initialRunsSurvey: boolean;
  initialIsPostMutasi: boolean;
  diagnosticScore: number;
  summary: PersonalMasterySummary;
  serverOfflineState: OfflineLearningState;
}

const STORAGE_KEY = "pintar-stat:offline-learning:v1";

const EMPTY_OFFLINE_STATE: OfflineLearningState = {
  profile: null,
  moduleProgress: [],
  spacedRetrievalQueue: [],
  jobAidDrafts: {},
};

let cachedRaw: string | null = null;
let cachedState: OfflineLearningState = EMPTY_OFFLINE_STATE;
const storeListeners = new Set<() => void>();

function subscribeLocalStore(callback: () => void): () => void {
  storeListeners.add(callback);
  if (typeof window === "undefined") {
    return () => {
      storeListeners.delete(callback);
    };
  }
  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === STORAGE_KEY) {
      callback();
    }
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    storeListeners.delete(callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function getLocalStoreSnapshot(): OfflineLearningState {
  if (typeof window === "undefined") return EMPTY_OFFLINE_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) {
      return cachedState;
    }
    cachedRaw = raw;
    cachedState = createLocalLearningStore(
      window.localStorage,
      STORAGE_KEY,
    ).load();
    return cachedState;
  } catch {
    return EMPTY_OFFLINE_STATE;
  }
}

function getServerStoreSnapshot(): OfflineLearningState {
  return EMPTY_OFFLINE_STATE;
}

function writeLocalStore(nextState: OfflineLearningState): void {
  if (typeof window === "undefined") return;
  const store = createLocalLearningStore(window.localStorage, STORAGE_KEY);
  store.save(nextState);
  cachedRaw = window.localStorage.getItem(STORAGE_KEY);
  cachedState = store.load();
  for (const listener of storeListeners) {
    listener();
  }
}

function statusBadgeClass(status: PersonalModuleStatusLabel): string {
  if (status === "Selesai") return "rd-code-badge rd-code-badge--lime";
  if (status === "Dilewati via Bypass") return "rd-code-badge rd-code-badge--sky";
  if (status === "Perlu Tinjau") return "rd-code-badge rd-code-badge--yellow";
  return "rd-code-badge";
}

function pathwayLabel(mode: PersonalMasterySummary["pathwayMode"]): string {
  if (mode === "bypass") return "Akselerasi Bypass (State C)";
  if (mode === "intermediate") return "Jalur Pelengkapan (State B)";
  if (mode === "executive") return "Ringkasan Eksekutif (JA-08)";
  return "Jalur Kompromin Penuh (State A)";
}

export function PersonalProfile({
  userId,
  fullName,
  opdName,
  initialRoleTier,
  initialRunsSurvey,
  initialIsPostMutasi,
  diagnosticScore,
  summary,
  serverOfflineState,
}: PersonalProfileProps) {
  const router = useRouter();
  const localState = useSyncExternalStore(
    subscribeLocalStore,
    getLocalStoreSnapshot,
    getServerStoreSnapshot,
  );

  const [roleTier, setRoleTier] = useState<RoleTierNumber>(initialRoleTier);
  const [runsSurvey, setRunsSurvey] = useState<boolean>(initialRunsSurvey);
  const [isPostMutasi, setIsPostMutasi] = useState<boolean>(initialIsPostMutasi);
  const [profileFeedback, setProfileFeedback] = useState<{
    kind: "ok" | "err";
    message: string;
  } | null>(null);
  const [packetFeedback, setPacketFeedback] = useState<{
    kind: "ok" | "err";
    message: string;
  } | null>(null);
  const [lastExportMeta, setLastExportMeta] = useState<{
    checksum: string;
    exportedAt: string;
  } | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSaveProfile() {
    setProfileFeedback(null);
    startTransition(async () => {
      try {
        const result = await updatePersonalProfileAction({
          roleTier,
          runsSurvey,
          isPostMutasi,
        });

        try {
          const currentLocal = getLocalStoreSnapshot();
          writeLocalStore({
            ...currentLocal,
            profile: {
              userId,
              roleTier: result.roleTier,
              runsSurvey: result.runsSurvey,
              isPostMutasi: result.isPostMutasi,
              diagnosticScore: result.diagnosticScore,
              pathwayMode: result.pathwayMode,
              flaggedMisconceptions:
                currentLocal.profile?.flaggedMisconceptions ??
                serverOfflineState.profile?.flaggedMisconceptions ??
                [],
            },
          });
        } catch {
          // Local storage sync is best-effort alongside PostgreSQL.
        }

        setProfileFeedback({
          kind: "ok",
          message: `Preferensi peran Tier ${result.roleTier} tersimpan ke basis data dan penyimpanan luring.`,
        });
        router.refresh();
      } catch (err) {
        setProfileFeedback({
          kind: "err",
          message:
            err instanceof Error
              ? err.message
              : "Gagal menyimpan pembaruan profil.",
        });
      }
    });
  }

  function handleExportPacket() {
    setPacketFeedback(null);
    try {
      const mergedState: OfflineLearningState = {
        profile: localState.profile ?? serverOfflineState.profile,
        moduleProgress:
          localState.moduleProgress.length > 0
            ? localState.moduleProgress
            : serverOfflineState.moduleProgress,
        spacedRetrievalQueue:
          localState.spacedRetrievalQueue.length > 0
            ? localState.spacedRetrievalQueue
            : serverOfflineState.spacedRetrievalQueue,
        jobAidDrafts:
          Object.keys(localState.jobAidDrafts).length > 0
            ? localState.jobAidDrafts
            : serverOfflineState.jobAidDrafts,
      };

      writeLocalStore(mergedState);
      const packetJson = exportVerificationPacket(mergedState);
      const parsed = parseVerificationPacket(packetJson);

      const blob = new Blob([packetJson], {
        type: "application/json;charset=utf-8",
      });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `pintar-stat-verifikasi-${userId.slice(0, 8)}.json`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);

      setLastExportMeta({
        checksum: parsed.checksum,
        exportedAt: parsed.exportedAt,
      });
      setPacketFeedback({
        kind: "ok",
        message:
          "Paket verifikasi luring (.json) tervalidasi SHA-256 dan bebas NIK berhasil diekspor.",
      });
    } catch (err) {
      setPacketFeedback({
        kind: "err",
        message:
          err instanceof Error
            ? err.message
            : "Gagal mengekspor paket verifikasi luring.",
      });
    }
  }

  async function handleImportPacketFile(event: ChangeEvent<HTMLInputElement>) {
    setPacketFeedback(null);
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    try {
      const rawText = await file.text();
      const verified = parseVerificationPacket(rawText);
      writeLocalStore(verified.payload);
      setPacketFeedback({
        kind: "ok",
        message: `Paket terverifikasi (SHA-256 cocok, diekspor ${verified.exportedAt.slice(0, 10)}) dimuat ke penyimpanan luring (${verified.payload.moduleProgress.length} unit modul, ${verified.payload.spacedRetrievalQueue.length} jadwal jeda).`,
      });
    } catch (err) {
      setPacketFeedback({
        kind: "err",
        message:
          err instanceof Error
            ? err.message
            : "Paket verifikasi tidak valid atau ditolak penjaga NIK.",
        });
    }
  }

  const jpPercent = Math.min(
    100,
    Math.round(
      (summary.jpBreakdown.totalJpEarned / summary.jpBreakdown.targetTotalJp) *
        100,
    ),
  );

  return (
    <div className="rd-shell">
      <section className="rd-hero" aria-label="Profil pribadi pengelola data">
        <div className="rd-hero-copy">
          <span className="rd-kicker rd-kicker--sky">
            Ruang Pribadi | Tidak Ditampilkan di Papan Publik
          </span>
          <h1 className="rd-title">Profil &amp; Sinkronisasi Luring: {fullName}</h1>
          <p className="rd-subtitle">
            {opdName} — Jalur aktif: {pathwayLabel(summary.pathwayMode)} (Skor
            diagnostik MOD-00: {diagnosticScore}%).
          </p>
        </div>

        <div className="rd-hero-actions">
          <Link href="/mulai" className="rd-btn-secondary">
            Ulangi Diagnostik MOD-00
          </Link>
        </div>
      </section>

      <div className="rd-two-col">
        <section className="rd-panel" aria-label="Pengaturan peran, survei, dan mutasi">
          <div className="rd-panel-head">
            <h2 className="rd-section-title">Pengaturan Peran &amp; Konteks OPD</h2>
            <span className="rd-code-badge">Tier {roleTier}</span>
          </div>

          <p className="rd-muted">
            Sesuaikan peran Tier 1 sampai Tier 5, keikutsertaan survei
            (membuka cabang MOD-05), atau status pasca-mutasi untuk memicu
            protokol serah terima JA-01.
          </p>

          <div
            className="rd-tier-selector"
            role="group"
            aria-label="Pilih Role Tier 1 sampai 5"
          >
            {ROLE_TIERS.map((meta) => (
              <button
                key={meta.tier}
                type="button"
                className="rd-tier-option"
                aria-pressed={roleTier === meta.tier}
                onClick={() => setRoleTier(meta.tier)}
              >
                <span>{meta.shortTitle}</span>
                <span className="rd-stat-sub">{meta.label}</span>
              </button>
            ))}
          </div>

          <label className="rd-switch-row">
            <span>
              <strong>OPD Menjalankan Survei / Big Data</strong>
              <br />
              <span className="rd-muted">
                Aktifkan cabang MOD-05 (sampel, penimbang, SE/RSE, wajib ROMANTIK).
              </span>
            </span>
            <input
              type="checkbox"
              checked={runsSurvey}
              onChange={(e) => setRunsSurvey(e.target.checked)}
            />
          </label>

          <label className="rd-switch-row">
            <span>
              <strong>Status Pasca-Mutasi / Rotasi (&lt;= 30 Hari)</strong>
              <br />
              <span className="rd-muted">
                Aktifkan protokol cepat H+1..H+30, Kartu JA-01, dan triase ulang.
              </span>
            </span>
            <input
              type="checkbox"
              checked={isPostMutasi}
              onChange={(e) => setIsPostMutasi(e.target.checked)}
            />
          </label>

          <div className="rd-hero-actions">
            <button
              type="button"
              className="rd-btn-primary"
              disabled={isPending}
              onClick={handleSaveProfile}
            >
              {isPending ? "Menyimpan..." : "Simpan Pengaturan Profil"}
            </button>
          </div>

          {profileFeedback && (
            <div
              className={
                profileFeedback.kind === "ok"
                  ? "rd-feedback-ok"
                  : "rd-feedback-err"
              }
              role="status"
            >
              {profileFeedback.message}
            </div>
          )}
        </section>

        <section
          className="rd-panel"
          aria-label="Progres pengakuan 20 JP PerLAN 6/2023"
        >
          <div className="rd-panel-head">
            <h2 className="rd-section-title">Verifikasi 20 JP (PerLAN 6/2023)</h2>
            <span
              className={
                summary.jp20Eligible
                  ? "rd-code-badge rd-code-badge--lime"
                  : "rd-code-badge rd-code-badge--yellow"
              }
            >
              {summary.jp20Eligible ? "Memenuhi Syarat 20 JP" : "Belum Lengkap"}
            </span>
          </div>

          <div className="rd-stat-box">
            <div className="rd-row-top">
              <span className="rd-stat-label">
                Skema 70:20:10 ASN Corpu (3-Bukti Nyata)
              </span>
              <span className="rd-stat-value">
                {summary.jpBreakdown.totalJpEarned}/{summary.jpBreakdown.targetTotalJp} JP
              </span>
            </div>
            <div className="rd-bar-track" aria-hidden="true">
              <div
                className="rd-bar-fill rd-bar-fill--lime"
                style={{ width: `${jpPercent}%` }}
              />
            </div>
          </div>

          <div className="rd-stat-grid">
            <div className="rd-stat-box">
              <span className="rd-stat-label">10% Formal (Tier 3A &gt;= 75)</span>
              <span className="rd-stat-value">
                {summary.jpBreakdown.formal10PercentJp} JP
              </span>
              <span className="rd-stat-sub">
                {summary.tier3APassed ? "Lulus Ujian Kapston" : "Belum lulus Tier 3A"}
              </span>
            </div>
            <div className="rd-stat-box">
              <span className="rd-stat-label">20% Sosial (2x Coaching Clinic)</span>
              <span className="rd-stat-value">
                {summary.jpBreakdown.social20PercentJp} JP
              </span>
              <span className="rd-stat-sub">
                {summary.coachingClinicPassed
                  ? "Verifikasi klinik tuntas"
                  : "Butuh 2 sesi Format C"}
              </span>
            </div>
            <div className="rd-stat-box">
              <span className="rd-stat-label">70% Tempat Kerja (Tier 3B)</span>
              <span className="rd-stat-value">
                {summary.jpBreakdown.workplace70PercentJp} JP
              </span>
              <span className="rd-stat-sub">
                {summary.tier3BPassed
                  ? "Skor >= 15/20 dan Privasi Lolos"
                  : summary.privacyGatePassed
                    ? "Skor karya nyata < 15/20"
                    : "Tertahan Kriteria 4 Privasi"}
              </span>
            </div>
            <div className="rd-stat-box">
              <span className="rd-stat-label">Aksi Penuntasan</span>
              <div className="rd-hero-actions">
                <Link href="/belajar/kapston" className="rd-module-link">
                  Kapston 3A
                </Link>
                <Link href="/alat-bantu" className="rd-module-link">
                  Bundel 3B
                </Link>
              </div>
            </div>
          </div>

          {summary.missingRequirements.length > 0 && (
            <ul className="rd-checklist">
              {summary.missingRequirements.map((req) => (
                <li key={req} className="rd-check-row">
                  <span className="rd-muted">{req}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section className="rd-panel" aria-label="Daftar periksa penguasaan modul pribadi">
        <div className="rd-panel-head">
          <h2 className="rd-section-title">
            Daftar Penguasaan Modul Pribadi (MOD-00 s.d. MOD-06)
          </h2>
          <span className="rd-code-badge">Privat</span>
        </div>

        <ul className="rd-checklist">
          {summary.modules.map((mod) => (
            <li key={mod.moduleId} className="rd-check-row">
              <div className="rd-row-top">
                <div className="rd-hero-actions">
                  <span className="rd-code-badge rd-code-badge--dark">
                    {mod.moduleId} ({mod.estJp} JP)
                  </span>
                  <strong>{mod.title}</strong>
                </div>

                <div className="rd-hero-actions">
                  <span className={statusBadgeClass(mod.status)}>
                    {mod.status}
                  </span>
                  <Link href={moduleHrefFor(mod.moduleId)} className="rd-module-link">
                    Buka
                  </Link>
                </div>
              </div>
              {mod.isSurveyBranch && !summary.runsSurvey && (
                <span className="rd-muted">
                  Cabang khusus Survei dan Big Data (opsional jika OPD tidak
                  menjalankan survei).
                </span>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section
        className="rd-panel"
        aria-label="Ekspor dan impor paket verifikasi luring JSON"
      >
        <div className="rd-panel-head">
          <h2 className="rd-section-title">
            Paket Verifikasi Luring (.json) untuk Daerah 3T
          </h2>
          <span className="rd-code-badge rd-code-badge--sky">
            SHA-256 + Penjaga NIK 16 Digit
          </span>
        </div>

        <p className="rd-muted">
          Gunakan ekspor dan impor berkas .json bertanda tangan checksum SHA-256
          untuk memindahkan bukti belajar dan draf Job Aid lewat flashdisk atau
          email berkala saat jaringan internet OPD terputus. Berkas yang memuat
          NIK 16 digit ditolak otomatis.
        </p>

        <div className="rd-stat-grid">
          <div className="rd-stat-box">
            <span className="rd-stat-label">Unit Modul Tersimpan Luring</span>
            <span className="rd-stat-value">
              {localState.moduleProgress.length}
            </span>
          </div>
          <div className="rd-stat-box">
            <span className="rd-stat-label">Antrean Jeda &amp; Draf Alat Bantu</span>
            <span className="rd-stat-value">
              {localState.spacedRetrievalQueue.length} /{" "}
              {Object.keys(localState.jobAidDrafts).length}
            </span>
          </div>
        </div>

        <div className="rd-hero-actions">
          <button
            type="button"
            className="rd-btn-primary"
            onClick={handleExportPacket}
          >
            Ekspor Paket Verifikasi (.json)
          </button>

          <label className="rd-file-label">
            <span>Impor Paket Verifikasi (.json)</span>
            <input
              type="file"
              accept=".json,application/json"
              className="rd-file-input"
              onChange={handleImportPacketFile}
            />
          </label>
        </div>

        {packetFeedback && (
          <div
            className={
              packetFeedback.kind === "ok"
                ? "rd-feedback-ok"
                : "rd-feedback-err"
            }
            role="status"
          >
            {packetFeedback.message}
          </div>
        )}

        {lastExportMeta && (
          <pre className="rd-pre">
            {`Checksum SHA-256: ${lastExportMeta.checksum}\nDiekspor pada: ${lastExportMeta.exportedAt}`}
          </pre>
        )}
      </section>
    </div>
  );
}
