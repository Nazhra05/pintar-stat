"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { saveDiagnosticTriageAction } from "@/app/mulai/actions";
import { ArrowRight, CheckIcon } from "@/components/home/dv-icons";
import { ExecutiveJa08View } from "@/components/home/executive-ja08-view";
import { FtFpFrFeedbackCard } from "@/components/learning/ft-fp-fr-feedback";
import {
  evaluateDiagnosticAnswer,
  getDiagnosticScenarios,
  moduleHrefFor,
  ROLE_TIERS,
  type DiagnosticAnswerEvaluation,
  type DiagnosticOptionKey,
  type DiagnosticPathwayMode,
  type DiagnosticRouteResult,
  type RoleTierNumber,
} from "@/domain/assessment/diagnostic-router";
import type { LearnerProfileRecord } from "@/infrastructure/db/learning-repository";
import { createLocalLearningStore } from "@/infrastructure/offline/local-store";
import "@/components/home/dashboard.css";

export interface DiagnosticTriageProps {
  initialProfile: LearnerProfileRecord | null;
  userId: string;
  opdName: string;
}

type TriagePhase = "setup" | "questions" | "executive" | "summary";

const PATHWAY_LABELS: Record<DiagnosticPathwayMode, string> = {
  executive: "Jalur Eksekutif JA-08 (Non-Kursus)",
  novice: "Jalur Penuh State A (Contoh Terpandu Lengkap)",
  intermediate: "Jalur Menengah State B (Tugas Pelengkapan)",
  bypass: "Jalur Akselerasi Bypass State C (Expertise Reversal)",
};

function toRoleTier(value: number | undefined): RoleTierNumber {
  if (value === 2 || value === 3 || value === 4 || value === 5) {
    return value;
  }
  return 1;
}

function persistProfileOffline(userId: string, route: DiagnosticRouteResult): void {
  if (typeof window === "undefined") return;
  try {
    const store = createLocalLearningStore(window.localStorage);
    const current = store.load();
    store.save({
      ...current,
      profile: {
        userId,
        roleTier: route.roleTier,
        runsSurvey: route.runsSurvey,
        isPostMutasi: route.isPostMutasi,
        diagnosticScore: route.scorePercent,
        pathwayMode: route.pathwayMode,
        flaggedMisconceptions: route.flaggedMisconceptions,
      },
    });
  } catch {
    // Offline local storage persistence is best-effort alongside PostgreSQL.
  }
}

export function DiagnosticTriage({
  initialProfile,
  userId,
  opdName,
}: DiagnosticTriageProps) {
  const [roleTier, setRoleTier] = useState<RoleTierNumber>(() =>
    toRoleTier(initialProfile?.roleTier),
  );
  const [runsSurvey, setRunsSurvey] = useState<boolean>(
    initialProfile?.runsSurvey ?? false,
  );
  const [isPostMutasi, setIsPostMutasi] = useState<boolean>(
    initialProfile?.isPostMutasi ?? false,
  );
  const [phase, setPhase] = useState<TriagePhase>("setup");
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, DiagnosticOptionKey>>({});
  const [currentEval, setCurrentEval] = useState<DiagnosticAnswerEvaluation | null>(
    null,
  );
  const [routeResult, setRouteResult] = useState<DiagnosticRouteResult | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const scenarios = getDiagnosticScenarios(isPostMutasi);
  const activeScenario = scenarios[stepIndex] ?? scenarios[0];

  function enterExecutiveMode() {
    setSaveError(null);
    startTransition(async () => {
      try {
        const saved = await saveDiagnosticTriageAction({
          roleTier: 5,
          runsSurvey: false,
          isPostMutasi,
          answers: {},
        });
        persistProfileOffline(userId, saved);
        setRouteResult(saved);
        setPhase("executive");
      } catch (err) {
        setSaveError(
          err instanceof Error
            ? err.message
            : "Gagal menyimpan profil peran Tier 5.",
        );
      }
    });
  }

  function handleSelectTier(tier: RoleTierNumber) {
    setRoleTier(tier);
    setSaveError(null);

    if (tier === 5) {
      enterExecutiveMode();
    }
  }

  function handleStartQuestions() {
    if (roleTier === 5) {
      enterExecutiveMode();
      return;
    }

    setSaveError(null);
    setAnswers({});
    setCurrentEval(null);
    setStepIndex(0);
    setPhase("questions");
  }

  function handlePickOption(key: DiagnosticOptionKey) {
    if (!activeScenario) return;
    setAnswers((prev) => ({ ...prev, [activeScenario.id]: key }));
    const evaluated = evaluateDiagnosticAnswer(activeScenario.id, key);
    setCurrentEval(evaluated);
  }

  function handleAdvanceScenario() {
    if (stepIndex + 1 < scenarios.length) {
      const nextIdx = stepIndex + 1;
      setStepIndex(nextIdx);
      const nextScenario = scenarios[nextIdx];
      const existingAnswer = nextScenario ? answers[nextScenario.id] : undefined;
      setCurrentEval(
        nextScenario && existingAnswer
          ? evaluateDiagnosticAnswer(nextScenario.id, existingAnswer)
          : null,
      );
      return;
    }

    setSaveError(null);
    startTransition(async () => {
      try {
        const saved = await saveDiagnosticTriageAction({
          roleTier,
          runsSurvey,
          isPostMutasi,
          answers,
        });
        persistProfileOffline(userId, saved);
        setRouteResult(saved);
        setPhase("summary");
      } catch (err) {
        setSaveError(
          err instanceof Error
            ? err.message
            : "Gagal menyimpan hasil diagnostik MOD-00.",
        );
      }
    });
  }

  if (phase === "executive") {
    return (
      <ExecutiveJa08View
        opdName={opdName}
        onSwitchRole={() => {
          setRoleTier(1);
          setPhase("setup");
        }}
      />
    );
  }

  if (phase === "summary" && routeResult) {
    const directTargetModule = routeResult.directTargetHref.startsWith("/belajar/")
      ? routeResult.directTargetHref.slice("/belajar/".length)
      : null;
    return (
      <div className="triage-wrap">
        <section className="stage-panel triage-stage" aria-label="Hasil Penempatan Jalur Belajar">
          <div className="triage-head">
            <div className="hero-meta-row">
              <span className="hero-inst-tag">MOD-00 Selesai</span>
              <span className="hero-kelas-badge">
                Skor {routeResult.scorePercent}% ({routeResult.correctCount}/
                {routeResult.totalQuestions})
              </span>
            </div>
            <h1 className="hero-title triage-title">
              {PATHWAY_LABELS[routeResult.pathwayMode]}
            </h1>
            <p className="hero-desc triage-desc">
              {routeResult.pathwayMode === "bypass"
                ? "Anda menguasai fondasi produksi data sektoral. MOD-01 sampai MOD-04 tetap terbuka sebagai referensi opsional sementara fokus utama diarahkan ke MOD-06 dan Alat Bantu JA-01 sampai JA-07."
                : routeResult.pathwayMode === "intermediate"
                  ? "Anda melewati pengantar dasar MOD-00 dan langsung memulai tugas pelengkapan (State B) sesuai peran Anda."
                  : "Anda memulai alur penuh State A dengan contoh kerja terpandu langkah demi langkah agar konsep Kompromin tertata utuh."}
            </p>
          </div>

          <div className="triage-summary-grid">
            <div className="triage-summary-card">
              <h2 className="triage-card-heading">Modul Utama Jalur Anda</h2>
              <ul className="triage-mod-list">
                {routeResult.recommendedModules.map((modId) => (
                  <li key={modId} className="triage-mod-pill is-primary">
                    <Link href={moduleHrefFor(modId)}>{modId}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {routeResult.referenceModules.length > 0 ? (
              <div className="triage-summary-card">
                <h2 className="triage-card-heading">Referensi Opsional Terbuka</h2>
                <ul className="triage-mod-list">
                  {routeResult.referenceModules.map((modId) => (
                    <li key={modId} className="triage-mod-pill">
                      <Link href={moduleHrefFor(modId)}>{modId}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="triage-summary-card">
              <h2 className="triage-card-heading">Catatan Miskonsepsi untuk Penyegaran</h2>
              {routeResult.flaggedMisconceptions.length > 0 ? (
                <ul className="triage-mod-list">
                  {routeResult.flaggedMisconceptions.map((mId) => (
                    <li key={mId} className="triage-mod-pill is-warn">
                      {mId}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="triage-muted">
                  Tidak ada miskonsepsi yang tertandai dari skenario diagnostik.
                </p>
              )}
            </div>
          </div>

          <div className="hero-actions">
            <Link className="hero-btn hero-btn--primary" href="/">
              <span>Buka Beranda Jalur Saya</span>
              <ArrowRight size={15} />
            </Link>
            <Link
              className="hero-btn hero-btn--secondary"
              href={routeResult.directTargetHref}
            >
              <span>
                {directTargetModule
                  ? `Langsung ke ${directTargetModule}`
                  : "Lanjut Belajar"}
              </span>
            </Link>
            <button
              type="button"
              className="hero-btn hero-btn--secondary"
              onClick={() => setPhase("setup")}
            >
              <span>Ubah Konfigurasi</span>
            </button>
          </div>
        </section>
      </div>
    );
  }

  if (phase === "questions" && activeScenario) {
    const selectedKey = answers[activeScenario.id];
    const isLast = stepIndex + 1 === scenarios.length;

    return (
      <div className="triage-wrap">
        <section
          className="stage-panel triage-stage"
          aria-label={`Diagnostik MOD-00 Skenario ${stepIndex + 1} dari ${scenarios.length}`}
        >
          <div className="triage-head">
            <div className="hero-meta-row">
              <span className="hero-inst-tag">
                {isPostMutasi ? "Jalur Pasca-Mutasi (D-Alt)" : "Diagnostik Penempatan MOD-00"}
              </span>
              <span className="hero-kelas-badge">
                Skenario {stepIndex + 1} dari {scenarios.length}
              </span>
            </div>
            <h1 className="hero-title triage-title">{activeScenario.title}</h1>
          </div>

          <div className="triage-question-box">
            <p className="triage-prompt">{activeScenario.prompt}</p>

            <div className="triage-options" role="radiogroup" aria-label={activeScenario.title}>
              {activeScenario.options.map((option) => {
                const isSelected = selectedKey === option.key;
                return (
                  <button
                    key={option.key}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    className={`triage-option${isSelected ? " is-selected" : ""}`}
                    onClick={() => handlePickOption(option.key)}
                  >
                    <span className="triage-option-key">{option.key}</span>
                    <span className="triage-option-label">{option.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {currentEval ? (
            <FtFpFrFeedbackCard
              payload={currentEval.feedback}
              jobAidCode={currentEval.jobAidCode}
              jobAidHref="/alat-bantu"
            />
          ) : null}

          {saveError ? (
            <p className="triage-error" role="alert">
              {saveError}
            </p>
          ) : null}

          <div className="hero-actions">
            {currentEval ? (
              <button
                type="button"
                className="hero-btn hero-btn--primary"
                disabled={isPending}
                onClick={handleAdvanceScenario}
              >
                <span>
                  {isPending
                    ? "Menyimpan..."
                    : isLast
                      ? "Simpan dan Lihat Jalur Saya"
                      : "Lanjut ke Skenario Berikutnya"}
                </span>
                <ArrowRight size={15} />
              </button>
            ) : null}
            <button
              type="button"
              className="hero-btn hero-btn--secondary"
              disabled={isPending}
              onClick={() => setPhase("setup")}
            >
              <span>Kembali ke Pilihan Peran</span>
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="triage-wrap">
      <section className="stage-panel triage-stage" aria-label="Konfigurasi Peran dan Diagnostik MOD-00">
        <div className="triage-head">
          <div className="hero-meta-row">
            <span className="hero-inst-tag">{opdName}</span>
            <span className="hero-kelas-badge">MOD-00 Triage IP-01</span>
          </div>
          <h1 className="hero-title triage-title">
            Pilih Peran dan Jalur Kerja Anda
          </h1>
          <p className="hero-desc triage-desc">
            Penempatan singkat maksimal 10 menit agar Anda tidak mengulang materi
            yang sudah dikuasai. Pimpinan Daerah (Tier 5) langsung diarahkan ke
            Ringkasan Eksekutif JA-08 tanpa kuis.
          </p>
        </div>

        <div className="triage-tier-grid" role="radiogroup" aria-label="Pilih Peran Tier 1 sampai 5">
          {ROLE_TIERS.map((item) => {
            const isActive = roleTier === item.tier;
            return (
              <button
                key={item.tier}
                type="button"
                role="radio"
                aria-checked={isActive}
                disabled={isPending}
                className={`triage-tier-card${isActive ? " is-selected" : ""}`}
                onClick={() => handleSelectTier(item.tier)}
              >
                <div className="triage-tier-top">
                  <span className="triage-tier-badge">{item.shortTitle}</span>
                  {isActive ? <CheckIcon size={15} /> : null}
                </div>
                <strong className="triage-tier-name">{item.label}</strong>
                <span className="triage-tier-summary">{item.summary}</span>
              </button>
            );
          })}
        </div>

        <div className="triage-toggles">
          <label className="triage-toggle-row">
            <input
              type="checkbox"
              checked={runsSurvey}
              onChange={(e) => setRunsSurvey(e.target.checked)}
            />
            <span>
              <strong>OPD menjalankan Survei sampel atau Big Data</strong>
              <small>
                Aktifkan untuk menampilkan cabang khusus MOD-05 (Yamane, RSE, ROMANTIK wajib, dan 5 syarat Big Data 5.3.3). Jika hanya Kompromin, biarkan nonaktif.
              </small>
            </span>
          </label>

          <label className="triage-toggle-row">
            <input
              type="checkbox"
              checked={isPostMutasi}
              onChange={(e) => setIsPostMutasi(e.target.checked)}
            />
            <span>
              <strong>Saya staf baru atau baru mengalami mutasi posisi data</strong>
              <small>
                Menggunakan 3 skenario paralel D-Alt-01 sampai D-Alt-03 serta memprioritaskan paket serah terima JA-01.
              </small>
            </span>
          </label>
        </div>

        {saveError ? (
          <p className="triage-error" role="alert">
            {saveError}
          </p>
        ) : null}

        <div className="hero-actions">
          <button
            type="button"
            className="hero-btn hero-btn--primary"
            disabled={isPending}
            onClick={handleStartQuestions}
          >
            <span>
              {roleTier === 5
                ? "Buka Ringkasan Eksekutif JA-08"
                : `Mulai Diagnostik (${isPostMutasi ? "3 Skenario D-Alt" : "5 Skenario MOD-00"})`}
            </span>
            <ArrowRight size={15} />
          </button>
          <Link className="hero-btn hero-btn--secondary" href="/">
            <span>Kembali ke Beranda</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
