"use client";

import { useState } from "react";
import {
  OPD_STANDINGS_BY_PERIOD,
  rankOpdStandings,
  type StandingPeriod,
} from "@/domain/dashboard/dashboard-view-model";
import { Mascot } from "@/components/ui/mascot";
import { ProgressBar } from "@/components/ui/progress-bar";
import { TactileButton } from "@/components/ui/tactile-button";

export interface OpdLeaderboardViewProps {
  userOpdShortName: string;
  onGoToLearn: () => void;
}

const PERIOD_OPTIONS: readonly { id: StandingPeriod; label: string }[] = [
  { id: "week", label: "Minggu Ini" },
  { id: "all", label: "Semua Waktu" },
];

export function OpdLeaderboardView({
  userOpdShortName,
  onGoToLearn,
}: OpdLeaderboardViewProps) {
  const [period, setPeriod] = useState<StandingPeriod>("week");
  const standings = rankOpdStandings(OPD_STANDINGS_BY_PERIOD[period], period);

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 rounded-[var(--radius-xl)] bg-[var(--bg-subtle)] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="max-w-[54ch] space-y-2">
          <h1 className="font-[family-name:var(--font-display)] text-[22px] font-bold leading-[1.2] tracking-[-0.025em] text-[var(--ink)] sm:text-[24px]">
            Peringkat Kolaborasi OPD
          </h1>
          <p className="text-[16px] leading-[1.6] text-[var(--ink-secondary)]">
            Capaian bersama pengelola data antar-OPD Kabupaten Solok Selatan.
            Setiap sesi 3 sampai 5 menit memperkuat kualitas statistik sektoral
            daerah tanpa memajang peringkat individu.
          </p>
        </div>
        <div className="flex shrink-0 justify-center sm:justify-end">
          <Mascot character="susi" mood="present" size="md" interactive />
        </div>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Periode peringkat OPD"
          className="inline-flex rounded-[var(--radius-md)] bg-[var(--surface-muted)] p-1"
        >
          {PERIOD_OPTIONS.map((option) => {
            const isActive = period === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setPeriod(option.id)}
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
          Menampilkan {standings.length} instansi Kabupaten Solok Selatan
        </p>
      </div>

      <div className="overflow-hidden rounded-[var(--radius-lg)] border-[1.5px] border-[var(--border)] bg-[var(--surface)]">
        <ul className="divide-y divide-[var(--border)]">
          {standings.map((entry) => {
            const isUserOpd = entry.shortName === userOpdShortName;

            return (
              <li
                key={entry.opdSlug}
                className={[
                  "px-4 py-4 transition-colors sm:px-5",
                  isUserOpd ? "bg-[var(--accent-tint)]/65" : "bg-[var(--surface)]",
                ].join(" ")}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex min-w-0 items-start gap-3.5">
                    <span
                      className={[
                        "tabular-nums flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-sm)] text-[15px] font-bold",
                        isUserOpd
                          ? "bg-[var(--accent)] text-white"
                          : entry.hasStarted
                            ? "bg-[var(--surface-muted)] text-[var(--ink)]"
                            : "bg-[var(--bg-subtle)] text-[var(--muted)]",
                      ].join(" ")}
                    >
                      {entry.rank}
                    </span>

                    <div className="min-w-0 space-y-0.5">
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                        <span className="text-[17px] font-bold leading-[1.35] text-[var(--ink)]">
                          {entry.shortName}
                        </span>
                        {isUserOpd ? (
                          <span className="text-[13px] font-bold text-[var(--accent-ink-on-tint)]">
                            OPD Anda
                          </span>
                        ) : null}
                        {entry.isMentorReference ? (
                          <span className="text-[13px] font-semibold text-[var(--muted)]">
                            Pembina Statistik
                          </span>
                        ) : null}
                      </div>

                      <p className="text-[14px] leading-[1.45] text-[var(--muted)]">
                        {entry.fullName}
                      </p>

                      <p className="tabular-nums text-[13px] font-medium text-[var(--ink-secondary)]">
                        {entry.hasStarted
                          ? `${entry.activeParticipants} pengelola aktif · ${entry.statusLabel}`
                          : entry.statusLabel}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3 pl-12 sm:w-[220px] sm:pl-0">
                    <div className="min-w-0 flex-1">
                      <ProgressBar
                        value={entry.averageMasteryPercent}
                        max={100}
                        tone="accent"
                        aria-label={`Penguasaan materi ${entry.shortName}`}
                      />
                    </div>
                    <span
                      className={[
                        "tabular-nums w-12 text-right text-[15px] font-bold",
                        entry.hasStarted
                          ? "text-[var(--ink)]"
                          : "text-[var(--muted)]",
                      ].join(" ")}
                    >
                      {entry.averageMasteryPercent}%
                    </span>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="flex flex-col items-start justify-between gap-4 rounded-[var(--radius-lg)] bg-[var(--bg-subtle)] p-5 sm:flex-row sm:items-center">
        <div className="max-w-[52ch] space-y-1">
          <p className="text-[16px] font-bold text-[var(--ink)]">
            Tambah kontribusi untuk {userOpdShortName}
          </p>
          <p className="text-[14px] leading-[1.55] text-[var(--muted)]">
            Satu sesi singkat hari ini langsung memperkuat penguasaan kolektif
            OPD Anda di tingkat kabupaten.
          </p>
        </div>
        <TactileButton
          variant="primary"
          onClick={onGoToLearn}
          className="w-full shrink-0 sm:w-auto"
        >
          Lanjutkan Jalur Belajar
        </TactileButton>
      </div>
    </div>
  );
}
