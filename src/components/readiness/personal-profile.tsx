"use client";

import Image from "next/image";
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
  type RoleTierNumber,
} from "@/domain/assessment/diagnostic-router";
import {
  getDiagnosticPathwayDisplay,
  getModuleDisplay,
  getRoleTierDisplay,
  PLAIN_UI_COPY,
  ROLE_TIER_DISPLAY_MAP,
} from "@/domain/curriculum/display-copy";
import type {
  PersonalMasterySummary,
  PersonalModuleStatusLabel,
} from "@/domain/readiness/readiness-telemetry";
import { scanCitizenMicrodata } from "@/domain/job-aids/privacy-guard";
import {
  createLocalLearningStore,
  exportVerificationPacket,
  parseVerificationPacket,
  type OfflineLearningState,
} from "@/infrastructure/offline/local-store";
import "./readiness.css";

export interface OpdOptionItem {
  id: string;
  name: string;
}

export interface PersonalProfileProps {
  userId: string;
  fullName: string;
  opdId: string;
  opdName: string;
  opdOptions: readonly OpdOptionItem[];
  hasSubmittedPortfolio: boolean;
  initialRoleTier: RoleTierNumber;
  initialRunsSurvey: boolean;
  initialIsPostMutasi: boolean;
  diagnosticScore: number;
  summary: PersonalMasterySummary;
  serverOfflineState: OfflineLearningState;
}

const CLINIC_NOTE_DRAFT_KEY = "clinic-verifier-note";

const STORAGE_KEY = "pintar-stat:offline-learning:v1";

const ROLE_ORDER: readonly RoleTierNumber[] = [1, 2, 3, 4, 5];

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

function plainStatusLabel(status: PersonalModuleStatusLabel): string {
  if (status === "Selesai") return "Selesai";
  if (status === "Dilewati via Bypass") return "Dilewati Otomatis";
  if (status === "Perlu Tinjau") return "Sedang Dipelajari";
  return "Belum Mulai";
}

function statusPillClass(status: PersonalModuleStatusLabel): string {
  if (status === "Selesai") return "ps-pill ps-pill--lime";
  if (status === "Dilewati via Bypass") return "ps-pill ps-pill--sky";
  if (status === "Perlu Tinjau") return "ps-pill ps-pill--yellow";
  return "ps-pill ps-pill--soft";
}

function buildPlainNextSteps(summary: PersonalMasterySummary): string[] {
  const steps: string[] = [];
  if (!summary.tier3APassed) {
    steps.push("Selesaikan Ujian Studi Kasus dengan nilai minimal 75 dari 100.");
  }
  if (!summary.coachingClinicPassed) {
    steps.push("Ikuti 2 kali sesi Klinik Data bersama Walidata dan Pembina Data BPS.");
  }
  if (!summary.privacyGatePassed) {
    steps.push("Pastikan dokumen kerja OPD bebas dari NIK 16 digit dan rincian sel kecil terbuka.");
  } else if (!summary.tier3BPassed) {
    steps.push("Lengkapi paket dokumen kerja nyata OPD di menu Alat Kerja hingga memenuhi skor kelayakan.");
  }
  return steps;
}

export function PersonalProfile({
  userId,
  fullName,
  opdId,
  opdName,
  opdOptions,
  hasSubmittedPortfolio,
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

  const [displayName, setDisplayName] = useState<string>(fullName);
  const [selectedOpdId, setSelectedOpdId] = useState<string>(opdId);
  const [roleTier, setRoleTier] = useState<RoleTierNumber>(initialRoleTier);
  const [runsSurvey, setRunsSurvey] = useState<boolean>(initialRunsSurvey);
  const [isPostMutasi, setIsPostMutasi] = useState<boolean>(initialIsPostMutasi);
  const [clinicNoteOverride, setClinicNoteOverride] = useState<string | null>(
    null,
  );
  const [clinicNoteFeedback, setClinicNoteFeedback] = useState<{
    kind: "ok" | "err";
    message: string;
  } | null>(null);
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

  const savedClinicNote =
    typeof localState.jobAidDrafts[CLINIC_NOTE_DRAFT_KEY]?.note === "string"
      ? localState.jobAidDrafts[CLINIC_NOTE_DRAFT_KEY].note
      : "";
  const clinicVerifierNote = clinicNoteOverride ?? savedClinicNote;

  const currentRoleCopy = getRoleTierDisplay(roleTier);
  const pathwayCopy = getDiagnosticPathwayDisplay(summary.pathwayMode);
  const plainNextSteps = buildPlainNextSteps(summary);

  function handleSaveClinicNote() {
    setClinicNoteFeedback(null);
    const trimmed = clinicVerifierNote.trim();
    const scan = scanCitizenMicrodata({ clinicVerifierNote: trimmed });
    if (!scan.clean) {
      setClinicNoteFeedback({
        kind: "err",
        message:
          "Catatan ditolak oleh Penjaga Privasi Data: hapus NIK 16 digit atau nomor ponsel pribadi.",
      });
      return;
    }
    try {
      const currentLocal = getLocalStoreSnapshot();
      const nextDrafts = { ...currentLocal.jobAidDrafts };
      if (trimmed.length === 0) {
        delete nextDrafts[CLINIC_NOTE_DRAFT_KEY];
      } else {
        nextDrafts[CLINIC_NOTE_DRAFT_KEY] = {
          note: trimmed,
          status: "Menunggu Verifikasi Pembina",
          updatedAt: new Date().toISOString(),
        };
      }
      writeLocalStore({
        ...currentLocal,
        jobAidDrafts: nextDrafts,
      });
      setClinicNoteOverride(null);
      setClinicNoteFeedback({
        kind: "ok",
        message:
          trimmed.length === 0
            ? "Catatan pembina dikosongkan."
            : "Catatan tersimpan di perangkat (Menunggu Verifikasi Pembina).",
      });
    } catch {
      setClinicNoteFeedback({
        kind: "err",
        message: "Gagal menyimpan catatan pembina ke penyimpanan perangkat.",
      });
    }
  }

  function handleSaveProfile() {
    setProfileFeedback(null);
    const trimmedName = displayName.trim();
    if (trimmedName.length < 2) {
      setProfileFeedback({
        kind: "err",
        message: "Nama tampilan minimal 2 karakter.",
      });
      return;
    }
    const nameScan = scanCitizenMicrodata({ fullName: trimmedName });
    if (!nameScan.clean) {
      setProfileFeedback({
        kind: "err",
        message:
          "Nama tampilan ditolak oleh Penjaga Privasi Data: dilarang memasukkan NIK 16 digit atau nomor ponsel.",
      });
      return;
    }

    startTransition(async () => {
      try {
        const result = await updatePersonalProfileAction({
          roleTier,
          runsSurvey,
          isPostMutasi,
          fullName: trimmedName,
          opdId: selectedOpdId,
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

        const savedRoleCopy = getRoleTierDisplay(result.roleTier);
        setProfileFeedback({
          kind: "ok",
          message: `Profil ${result.fullName} (${result.opdName}) dan peran ${savedRoleCopy.label} tersimpan.`,
        });
        router.refresh();
      } catch (err) {
        setProfileFeedback({
          kind: "err",
          message:
            err instanceof Error
              ? err.message
              : "Gagal menyimpan pengaturan profil.",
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
      anchor.download = `pintar-stat-cadangan-${userId.slice(0, 8)}.json`;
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
          "Berkas cadangan (.json) lolos pemeriksaan keutuhan data serta bebas NIK dan berhasil disimpan ke perangkat.",
      });
    } catch (err) {
      setPacketFeedback({
        kind: "err",
        message:
          err instanceof Error
            ? err.message
            : "Gagal menyimpan berkas cadangan offline.",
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
        message: `Berkas cadangan valid (dibuat ${verified.exportedAt.slice(0, 10)}) berhasil dimuat ke perangkat (${verified.payload.moduleProgress.length} unit belajar dan ${verified.payload.spacedRetrievalQueue.length} jadwal pengingat).`,
      });
    } catch (err) {
      setPacketFeedback({
        kind: "err",
        message:
          err instanceof Error
            ? err.message
            : "Berkas cadangan tidak valid atau ditolak penjaga privasi NIK.",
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
      {/* Personal Header Banner */}
      <section className="ps-stage rd-hero" aria-label="Profil pribadi pengelola data">
        <div className="rd-hero-copy">
          <span className="ps-pill ps-pill--sky">
            RUANG PRIBADI - TIDAK DITAMPILKAN DI PAPAN PUBLIK
          </span>
          <h1 className="rd-title">{fullName}</h1>
          <p className="rd-subtitle">
            {opdName} | Peran: {currentRoleCopy.label} | Jalur aktif:{" "}
            {pathwayCopy.shortLabel}
            {diagnosticScore > 0 ? ` (Hasil cek awal: ${diagnosticScore}%)` : ""}
          </p>
        </div>

        <div className="rd-hero-actions">
          <Link href="/mulai" className="ps-btn ps-btn--secondary ps-btn--sm">
            Ulangi Cek Awal
          </Link>
          <Link href="/" className="ps-btn ps-btn--ghost ps-btn--sm">
            Buka Halaman Utama
          </Link>
        </div>
      </section>

      {/* Block 1 & Block 2: 2-Column Priority Workspace */}
      <div className="rd-two-col">
        {/* Block 1: Progres Sertifikat 20 JP Saya */}
        <section
          className="rd-card"
          aria-label="Progres Sertifikat 20 JP Saya"
        >
          <div className="rd-panel-head">
            <h2 className="rd-section-title">Progres Sertifikat 20 JP Saya</h2>
            <span
              className={`ps-pill ${
                summary.jp20Eligible ? "ps-pill--lime" : "ps-pill--yellow"
              }`}
            >
              {summary.jp20Eligible ? "Memenuhi 20 JP" : "Dalam Progres"}
            </span>
          </div>

          <div className="rd-jp-summary-box">
            <div className="rd-row-top">
              <span className="rd-stat-label">
                Capaian Pengakuan 20 JP (PerLAN 6/2023)
              </span>
              <strong className="rd-jp-count">
                {summary.jpBreakdown.totalJpEarned} dari{" "}
                {summary.jpBreakdown.targetTotalJp} JP tercapai
              </strong>
            </div>
            <div className="rd-bar-track" aria-hidden="true">
              <div
                className="rd-bar-fill rd-bar-fill--lime"
                style={{ width: `${jpPercent}%` }}
              />
            </div>
          </div>

          <ol className="rd-jp-steps" aria-label="Tiga langkah syarat 20 JP">
            <li className={`rd-jp-step${summary.tier3APassed ? " is-done" : ""}`}>
              <div className="rd-jp-step-main">
                <span className="rd-jp-step-num" aria-hidden="true">
                  {summary.tier3APassed ? "✓" : "1"}
                </span>
                <div>
                  <strong className="rd-jp-step-title">
                    Lulus Ujian Studi Kasus
                  </strong>
                  <p className="rd-muted">
                    {summary.jpBreakdown.formal10PercentJp} dari 6 JP (nilai minimal 75)
                  </p>
                </div>
              </div>
              <div className="rd-jp-step-right">
                <span
                  className={`ps-pill ${
                    summary.tier3APassed ? "ps-pill--lime" : "ps-pill--soft"
                  }`}
                >
                  {summary.tier3APassed ? "Lulus" : "Belum"}
                </span>
                <Link href="/belajar/kapston" className="rd-module-link">
                  Buka ↗
                </Link>
              </div>
            </li>

            <li
              className={`rd-jp-step${summary.coachingClinicPassed ? " is-done" : ""}`}
            >
              <div className="rd-jp-step-main">
                <span className="rd-jp-step-num" aria-hidden="true">
                  {summary.coachingClinicPassed ? "✓" : "2"}
                </span>
                <div>
                  <strong className="rd-jp-step-title">Ikut 2x Klinik Data</strong>
                  <p className="rd-muted">
                    {summary.jpBreakdown.social20PercentJp} dari 4 JP (pendampingan
                    Walidata &amp; BPS)
                  </p>
                </div>
              </div>
              <div className="rd-jp-step-right">
                <span
                  className={`ps-pill ${
                    summary.coachingClinicPassed
                      ? "ps-pill--lime"
                      : clinicVerifierNote.trim().length > 0
                        ? "ps-pill--yellow"
                        : "ps-pill--soft"
                  }`}
                >
                  {summary.coachingClinicPassed
                    ? "Tuntas"
                    : clinicVerifierNote.trim().length > 0
                      ? "Menunggu Verifikasi Pembina"
                      : "Belum Tuntas"}
                </span>
                <Link href="/kesiapan" className="rd-module-link">
                  Buka ↗
                </Link>
              </div>
              <div className="rd-clinic-note-box">
                <label className="rd-label" htmlFor="clinic-verifier-note">
                  Catatan Pembina / Verifikator BPS (opsional)
                </label>
                <textarea
                  id="clinic-verifier-note"
                  className="rd-textarea"
                  value={clinicVerifierNote}
                  onChange={(e) => setClinicNoteOverride(e.target.value)}
                  placeholder="Contoh: Sesi 1 Klinik Data 12 Des 2026 bersama Pembina Data BPS & Walidata Diskominfo (Menunggu Verifikasi Pembina)."
                />
                <div className="rd-hero-actions">
                  <button
                    type="button"
                    className="ps-btn ps-btn--secondary ps-btn--sm"
                    onClick={handleSaveClinicNote}
                  >
                    Simpan Catatan Pembina
                  </button>
                  {!summary.coachingClinicPassed ? (
                    <span className="rd-muted">
                      Status: Menunggu Verifikasi Pembina
                    </span>
                  ) : null}
                </div>
                {clinicNoteFeedback ? (
                  <div
                    className={
                      clinicNoteFeedback.kind === "ok"
                        ? "rd-feedback-ok"
                        : "rd-feedback-err"
                    }
                    role="status"
                  >
                    {clinicNoteFeedback.message}
                  </div>
                ) : null}
              </div>
            </li>

            <li className={`rd-jp-step${summary.tier3BPassed ? " is-done" : ""}`}>
              <div className="rd-jp-step-main">
                <span className="rd-jp-step-num" aria-hidden="true">
                  {summary.tier3BPassed ? "✓" : "3"}
                </span>
                <div>
                  <strong className="rd-jp-step-title">
                    Karya Nyata OPD Lolos Cek Privasi
                  </strong>
                  <p className="rd-muted">
                    {summary.jpBreakdown.workplace70PercentJp} dari 10 JP (dokumen
                    kerja bebas NIK)
                  </p>
                </div>
              </div>
              <div className="rd-jp-step-right">
                <span
                  className={`ps-pill ${
                    summary.tier3BPassed
                      ? "ps-pill--lime"
                      : hasSubmittedPortfolio && !summary.privacyGatePassed
                        ? "ps-pill--orange"
                        : "ps-pill--soft"
                  }`}
                >
                  {summary.tier3BPassed
                    ? "Lulus"
                    : hasSubmittedPortfolio && !summary.privacyGatePassed
                      ? "Tertahan Privasi"
                      : !hasSubmittedPortfolio
                        ? "Belum Diunggah"
                        : "Belum"}
                </span>
                <Link href="/alat-bantu?alat=portfolio" className="rd-module-link">
                  Buka ↗
                </Link>
              </div>
            </li>
          </ol>

          {plainNextSteps.length > 0 ? (
            <div className="rd-next-steps-box">
              <strong className="rd-next-steps-title">
                Yang masih perlu dilengkapi:
              </strong>
              <ul className="rd-next-steps-list">
                {plainNextSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>

        {/* Block 2: Peran & Pengaturan Belajar */}
        <section
          className="rd-card"
          aria-label="Peran dan Pengaturan Belajar"
        >
          <div className="rd-panel-head">
            <h2 className="rd-section-title">Peran &amp; Pengaturan Belajar</h2>
            <span className="ps-pill ps-pill--soft">
              {currentRoleCopy.shortLabel}
            </span>
          </div>

          <p className="rd-muted">
            Sesuaikan identitas OPD dan peran utama Anda agar topik belajar serta
            tampilan menu sesuai tugas harian.
          </p>

          <div className="rd-identity-grid">
            <div className="rd-field">
              <label className="rd-label" htmlFor="profile-full-name">
                Nama Tampilan
              </label>
              <input
                id="profile-full-name"
                type="text"
                className="rd-input"
                maxLength={80}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Nama pengelola data"
              />
            </div>

            <div className="rd-field">
              <label className="rd-label" htmlFor="profile-opd-id">
                OPD / Instansi
              </label>
              <select
                id="profile-opd-id"
                className="rd-select"
                value={selectedOpdId}
                onChange={(e) => setSelectedOpdId(e.target.value)}
              >
                {opdOptions.map((opd) => (
                  <option key={opd.id} value={opd.id}>
                    {opd.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div
            className="rd-role-list"
            role="group"
            aria-label="Pilih peran utama di OPD"
          >
            {ROLE_ORDER.map((tierNum) => {
              const roleCopy = ROLE_TIER_DISPLAY_MAP[tierNum];
              const isSelected = roleTier === tierNum;
              return (
                <button
                  key={tierNum}
                  type="button"
                  className="rd-role-option"
                  aria-pressed={isSelected}
                  onClick={() => setRoleTier(tierNum)}
                >
                  <span className="rd-role-option-title">{roleCopy.label}</span>
                  <span className="rd-role-option-sub">{roleCopy.summary}</span>
                </button>
              );
            })}
          </div>

          <label className="rd-switch-row">
            <span>
              <strong>OPD menjalankan survei lapangan</strong>
              <br />
              <span className="rd-muted">
                Aktifkan jika OPD Anda mengambil sampel responden warga atau rumah tangga.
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
              <strong>Baru ditugaskan atau pasca mutasi (≤ 30 hari)</strong>
              <br />
              <span className="rd-muted">
                Menonjolkan Kartu Serah Terima 10 Menit dan alur cepat pengenalan data OPD.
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
              className="ps-btn"
              disabled={isPending}
              onClick={handleSaveProfile}
            >
              {isPending ? "Menyimpan..." : "Simpan Pengaturan"}
            </button>
            <Link href="/kesiapan" className="ps-btn ps-btn--ghost ps-btn--sm">
              Lihat Kesiapan Tim
            </Link>
          </div>

          {profileFeedback ? (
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
          ) : null}
        </section>
      </div>

      {/* Daftar Progres Topik Pribadi */}
      <section
        className="ps-stage rd-panel"
        aria-label="Daftar Progres Topik Pribadi"
      >
        <div className="rd-panel-head">
          <div>
            <h2 className="rd-section-title">Daftar Progres Topik Pribadi</h2>
            <p className="rd-muted">
              Catatan kemajuan pribadi Anda. Tidak dibagikan ke papan peringkat atau
              peserta lain.
            </p>
          </div>
          <span className="ps-pill ps-pill--soft">Privat</span>
        </div>

        <ul className="rd-checklist">
          {summary.modules.map((mod) => {
            const display = getModuleDisplay(mod.moduleId);
            return (
              <li key={mod.moduleId} className="rd-topic-row">
                <div className="rd-row-top">
                  <div className="rd-topic-title-wrap">
                    <span className={`ps-pill ps-pill--${display.accent}`}>
                      {display.pillLabel}
                    </span>
                    <strong className="rd-topic-title">{display.title}</strong>
                  </div>

                  <div className="rd-hero-actions">
                    <span className={statusPillClass(mod.status)}>
                      {plainStatusLabel(mod.status)}
                    </span>
                    <Link
                      href={moduleHrefFor(mod.moduleId)}
                      className="rd-module-link"
                    >
                      Buka
                    </Link>
                  </div>
                </div>
                {mod.isSurveyBranch && !summary.runsSurvey ? (
                  <span className="rd-muted">
                    Topik tambahan opsional khusus OPD yang menjalankan survei sampel.
                  </span>
                ) : null}
              </li>
            );
          })}
        </ul>
      </section>

      {/* Block 3: Cadangan Offline */}
      <section className="rd-card rd-offline-card" aria-label="Cadangan Offline">
        <div className="rd-offline-head">
          <div className="rd-offline-copy">
            <span className="ps-pill ps-pill--lime">SIAP JARINGAN TERBATAS</span>
            <h2 className="rd-section-title">Cadangan Offline</h2>
            <p className="rd-muted">
              Simpan progres belajar dan draf formulir kerja Anda menjadi satu berkas
              cadangan (.json) agar aman dipindahkan saat koneksi internet kantor
              terbatas. Setiap berkas diperiksa keutuhannya otomatis dan langsung
              menolak data yang memuat NIK 16 digit.
            </p>
          </div>

          <div className="rd-jojo-pod" aria-hidden="true">
            <Image
              src="/karakter/jojo-tablet.webp"
              alt=""
              width={76}
              height={95}
              className="rd-jojo-img"
              unoptimized
            />
          </div>
        </div>

        <div className="rd-stat-grid">
          <div className="rd-stat-box">
            <span className="rd-stat-label">Unit tersimpan di perangkat</span>
            <span className="rd-stat-value">
              {localState.moduleProgress.length}
            </span>
          </div>
          <div className="rd-stat-box">
            <span className="rd-stat-label">Draf alat kerja tersimpan</span>
            <span className="rd-stat-value">
              {Object.keys(localState.jobAidDrafts).length}
            </span>
          </div>
        </div>

        <div className="rd-hero-actions">
          <button
            type="button"
            className="ps-btn"
            onClick={handleExportPacket}
          >
            Simpan Cadangan ke Perangkat
          </button>

          <label className="rd-file-label">
            <span>Muat Cadangan</span>
            <input
              type="file"
              accept=".json,application/json"
              className="rd-file-input"
              onChange={handleImportPacketFile}
            />
          </label>
        </div>

        {packetFeedback ? (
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
        ) : null}

        {lastExportMeta ? (
          <details className="ps-tech-ref">
            <summary>{PLAIN_UI_COPY.techRefSummary}</summary>
            <pre className="rd-pre" style={{ marginTop: "8px" }}>
              {`Kode Verifikasi Keutuhan: ${lastExportMeta.checksum}\nWaktu Ekspor: ${lastExportMeta.exportedAt}`}
            </pre>
          </details>
        ) : null}
      </section>
    </div>
  );
}
