"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  EPSS_DOMAINS,
  type EpssDomainId,
} from "@/domain/curriculum/epss-domains";
import {
  CREDENTIAL_CATALOG,
  type CredentialItem,
} from "@/domain/dashboard/dashboard-view-model";
import { Mascot } from "@/components/ui/mascot";
import {
  StatVector,
  type StatVectorName,
} from "@/components/ui/stat-vectors";
import { TactileButton } from "@/components/ui/tactile-button";

export interface CredentialsViewProps {
  completedUnit1Count: number;
  completedCoreCount: number;
  onGoToLearn: () => void;
}

type CredentialFilter = "all" | "unlocked" | "in_progress";

const FILTER_OPTIONS: readonly { id: CredentialFilter; label: string }[] = [
  { id: "all", label: "Semua" },
  { id: "unlocked", label: "Diraih" },
  { id: "in_progress", label: "Sedang Berjalan" },
];

const DOMAIN_VECTOR_MAP: Record<EpssDomainId, StatVectorName> = {
  sdi: "metadata-tag",
  "kualitas-data": "quality-gate",
  "proses-bisnis": "gsbpm-flow",
  kelembagaan: "walidata-sync",
  "statistik-nasional": "romantik-seal",
};

export function CredentialsView({
  completedUnit1Count,
  completedCoreCount,
  onGoToLearn,
}: CredentialsViewProps) {
  const [filter, setFilter] = useState<CredentialFilter>("all");
  const [selectedCredential, setSelectedCredential] =
    useState<CredentialItem | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const openCredentialPreview = useCallback((credential: CredentialItem) => {
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setSelectedCredential(credential);
  }, []);

  const closeCredentialPreview = useCallback(() => {
    setSelectedCredential(null);
    const previousFocus = previousFocusRef.current;
    previousFocusRef.current = null;
    if (previousFocus && previousFocus.isConnected) {
      requestAnimationFrame(() => previousFocus.focus());
    }
  }, []);

  useEffect(() => {
    if (!selectedCredential) {
      return;
    }

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeCredentialPreview();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedCredential, closeCredentialPreview]);

  const unlockedCount = CREDENTIAL_CATALOG.filter(
    (item) => item.isUnlocked,
  ).length;

  const filteredCredentials = CREDENTIAL_CATALOG.filter((item) => {
    if (filter === "unlocked") {
      return item.isUnlocked;
    }
    if (filter === "in_progress") {
      return !item.isUnlocked;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <header className="space-y-5 rounded-[var(--radius-xl)] bg-[var(--bg-subtle)] p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-[54ch] space-y-2">
            <h1 className="font-[family-name:var(--font-display)] text-[22px] font-bold leading-[1.2] tracking-[-0.025em] text-[var(--ink)] sm:text-[24px]">
              Dompet Pencapaian & Kredensial
            </h1>
            <p className="text-[16px] leading-[1.6] text-[var(--ink-secondary)]">
              Catatan keterampilan statistik sektoral yang siap ditunjukkan
              kepada pimpinan OPD dan tersinkron ke akun{" "}
              <strong className="font-semibold text-[var(--ink)]">
                Warkop
              </strong>
              .
            </p>
            <p className="tabular-nums text-[14px] font-semibold text-[var(--accent-ink-on-tint)]">
              {unlockedCount} dari {CREDENTIAL_CATALOG.length} kredensial
              diraih · Unit 1: {completedUnit1Count}/3 · Konsep inti:{" "}
              {completedCoreCount}/7
            </p>
          </div>

          <div className="flex shrink-0 justify-center sm:justify-end">
            <Mascot character="susi" mood="celebrate" size="md" interactive />
          </div>
        </div>

        <div className="border-t border-[var(--border)] pt-4">
          <p className="mb-3 text-[13px] font-semibold text-[var(--muted)]">
            Peta 5 Domain EPSS (Evaluasi Penyelenggaraan Statistik Sektoral)
          </p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {EPSS_DOMAINS.map((domain) => (
              <div
                key={domain.id}
                className="flex items-center justify-between rounded-[var(--radius-md)] bg-[var(--surface)] px-3.5 py-2.5"
              >
                <span className="text-[14px] font-semibold text-[var(--ink)]">
                  {domain.name}
                </span>
                <span className="tabular-nums text-[14px] font-bold text-[var(--accent-ink-on-tint)]">
                  {domain.weightPercent}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Filter daftar kredensial"
          className="inline-flex rounded-[var(--radius-md)] bg-[var(--surface-muted)] p-1"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = filter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setFilter(option.id)}
                className={[
                  "focus-ring min-h-[44px] rounded-[var(--radius-sm)] px-4 text-[15px] font-semibold transition-colors",
                  isActive
                    ? "bg-[var(--surface)] text-[var(--accent-ink-on-tint)] shadow-xs"
                    : "text-[var(--muted)] hover:text-[var(--ink)]",
                ].join(" ")}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <p className="tabular-nums text-[13px] font-medium text-[var(--muted)]">
          {filteredCredentials.length} kredensial ditampilkan
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {filteredCredentials.map((credential) => {
          const vectorName = DOMAIN_VECTOR_MAP[credential.domainId];

          return (
            <button
              key={credential.code}
              type="button"
              onClick={() => openCredentialPreview(credential)}
              className={[
                "focus-ring flex w-full flex-col justify-between gap-4 rounded-[var(--radius-lg)] border-[1.5px] p-5 text-left transition-colors",
                credential.isUnlocked
                  ? "border-[var(--border-strong)] bg-[var(--surface)] hover:bg-[var(--bg-subtle)]"
                  : "border-[var(--border)] bg-[var(--bg-subtle)]/70 hover:bg-[var(--surface)]",
              ].join(" ")}
            >
              <div className="flex items-start gap-3.5">
                <div
                  className={[
                    "flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-md)]",
                    credential.isUnlocked
                      ? "bg-[var(--correct-tint)]"
                      : "bg-[var(--surface-muted)]",
                  ].join(" ")}
                >
                  <StatVector
                    name={vectorName}
                    tone={credential.isUnlocked ? "correct" : "default"}
                    className="h-8 w-8"
                  />
                </div>

                <div className="min-w-0 space-y-1">
                  <p className="text-[13px] font-semibold text-[var(--muted)]">
                    {credential.domainLabel}
                  </p>
                  <h2 className="text-[17px] font-bold leading-[1.35] text-[var(--ink)]">
                    {credential.title}
                  </h2>
                </div>
              </div>

              <p className="text-[15px] leading-[1.55] text-[var(--ink-secondary)]">
                {credential.skillDescription}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
                <div className="space-y-0.5">
                  <p
                    className={[
                      "text-[13px] font-semibold",
                      credential.isUnlocked
                        ? "text-[var(--correct-deep)]"
                        : "text-[var(--muted)]",
                    ].join(" ")}
                  >
                    {credential.warkopSyncLabel}
                  </p>
                  <p className="tabular-nums text-[13px] text-[var(--muted)]">
                    {credential.isUnlocked && credential.awardedDateLabel
                      ? `Diraih ${credential.awardedDateLabel}`
                      : credential.unlockRequirement}
                  </p>
                </div>

                <span className="text-[14px] font-bold text-[var(--accent-ink-on-tint)]">
                  Pratinjau
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {selectedCredential ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#0F172A]/45 p-0 sm:items-center sm:p-4"
          onClick={closeCredentialPreview}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="credential-preview-title"
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-[540px] rounded-t-[var(--radius-xl)] border-[1.5px] border-[var(--border)] bg-[var(--surface)] p-5 shadow-xl sm:rounded-[var(--radius-xl)] sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-[13px] font-semibold text-[var(--accent-ink-on-tint)]">
                  Pratinjau Kredensial Siap Tunjuk Atasan
                </p>
                <h2
                  id="credential-preview-title"
                  className="font-[family-name:var(--font-display)] text-[20px] font-bold leading-[1.25] text-[var(--ink)]"
                >
                  {selectedCredential.title}
                </h2>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeCredentialPreview}
                className="focus-ring min-h-[44px] rounded-[var(--radius-sm)] px-3 text-[14px] font-semibold text-[var(--muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]"
              >
                Tutup
              </button>
            </div>

            <div className="mt-4 flex flex-col gap-4 rounded-[var(--radius-lg)] bg-[var(--bg-subtle)] p-4 sm:flex-row sm:items-center">
              <div className="min-w-0 flex-1 space-y-2.5">
                <div className="flex items-center gap-3">
                  <StatVector
                    name={DOMAIN_VECTOR_MAP[selectedCredential.domainId]}
                    tone={selectedCredential.isUnlocked ? "correct" : "accent"}
                    className="h-9 w-9 shrink-0"
                  />
                  <div>
                    <p className="text-[14px] font-bold text-[var(--ink)]">
                      Domain {selectedCredential.domainLabel}
                    </p>
                    <p className="tabular-nums text-[13px] text-[var(--muted)]">
                      {selectedCredential.isUnlocked &&
                      selectedCredential.awardedDateLabel
                        ? `Ditetapkan ${selectedCredential.awardedDateLabel}`
                        : "Status: Dalam proses penguasaan"}
                    </p>
                  </div>
                </div>

                <p className="text-[15px] leading-[1.6] text-[var(--ink-secondary)]">
                  {selectedCredential.skillDescription}
                </p>

                <div className="space-y-1 border-t border-[var(--border)] pt-2.5 text-[14px]">
                  <p className="font-semibold text-[var(--ink)]">
                    Sinkronisasi Warkop:{" "}
                    <span
                      className={
                        selectedCredential.isUnlocked
                          ? "text-[var(--correct-deep)]"
                          : "text-[var(--muted)]"
                      }
                    >
                      {selectedCredential.warkopSyncLabel}
                    </span>
                  </p>
                  <p className="text-[var(--muted)]">
                    {selectedCredential.isUnlocked
                      ? "Tercatat pada portofolio kompetensi statistik sektoral OPD Kabupaten Solok Selatan."
                      : `Syarat buka: ${selectedCredential.unlockRequirement}.`}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 justify-center sm:justify-end">
                <Mascot character="jojo" mood="calm" size="sm" animate="pop" />
              </div>
            </div>

            <div className="mt-5 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
              <TactileButton
                variant="secondary"
                onClick={closeCredentialPreview}
                className="w-full sm:w-auto"
              >
                Tutup
              </TactileButton>
              {!selectedCredential.isUnlocked ? (
                <TactileButton
                  variant="primary"
                  onClick={() => {
                    setSelectedCredential(null);
                    onGoToLearn();
                  }}
                  className="w-full sm:w-auto"
                >
                  Lanjutkan Belajar
                </TactileButton>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
