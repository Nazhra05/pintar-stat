"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  CHECKLIST_ITEMS,
  EXCEL_TEMPLATES,
  computeChecklistReadiness,
  evaluateClinicTicketEligibility,
  type ChecklistItemState,
} from "@/domain/dashboard/dashboard-view-model";
import { Mascot } from "@/components/ui/mascot";
import { ProgressBar } from "@/components/ui/progress-bar";
import { StatVector } from "@/components/ui/stat-vectors";
import { SurfaceCard } from "@/components/ui/surface-card";
import { TactileButton } from "@/components/ui/tactile-button";

export interface UtilitiesViewProps {
  checklistItems: ChecklistItemState[];
  onToggleChecklist: (id: string) => void;
  completedUnit1Count: number;
  completedCoreCount: number;
  onGoToLearn: () => void;
}

export function UtilitiesView({
  checklistItems,
  onToggleChecklist,
  completedUnit1Count,
  completedCoreCount,
  onGoToLearn,
}: UtilitiesViewProps) {
  const [isStructureModalOpen, setIsStructureModalOpen] = useState(false);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const openStructureModal = useCallback(() => {
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setIsStructureModalOpen(true);
  }, []);

  const closeStructureModal = useCallback(() => {
    setIsStructureModalOpen(false);
    const previousFocus = previousFocusRef.current;
    previousFocusRef.current = null;
    if (previousFocus && previousFocus.isConnected) {
      requestAnimationFrame(() => previousFocus.focus());
    }
  }, []);

  useEffect(() => {
    if (!isStructureModalOpen) {
      return;
    }

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeStructureModal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isStructureModalOpen, closeStructureModal]);

  const checklistById = new Map(
    checklistItems.map((item) => [item.id, item.checked]),
  );
  const readiness = computeChecklistReadiness(checklistItems);
  const clinicEligibility = evaluateClinicTicketEligibility(
    completedUnit1Count,
    completedCoreCount,
  );

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 rounded-[var(--radius-xl)] bg-[var(--bg-subtle)] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="max-w-[54ch] space-y-2">
          <h1 className="font-[family-name:var(--font-display)] text-[22px] font-bold leading-[1.2] tracking-[-0.025em] text-[var(--ink)] sm:text-[24px]">
            Kotak Alat Meja Kerja OPD
          </h1>
          <p className="text-[16px] leading-[1.6] text-[var(--ink-secondary)]">
            Alat bantu praktis untuk memeriksa kelengkapan tabel sebelum
            dikirim ke Walidata, menjaga struktur Excel tetap rapi, dan
            menjadwalkan konsultasi bersama Pembina BPS Solok Selatan.
          </p>
        </div>
        <div className="flex shrink-0 justify-center sm:justify-end">
          <Mascot character="pandu" mood="work" size="md" interactive />
        </div>
      </header>

      <SurfaceCard as="section" padding="lg" className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3">
            <StatVector
              name="checklist-audit"
              tone={readiness.isReady ? "correct" : "accent"}
              className="h-10 w-10 shrink-0"
            />
            <div className="space-y-1">
              <h2 className="font-[family-name:var(--font-display)] text-[20px] font-bold leading-[1.25] text-[var(--ink)]">
                Ceklis Review Data Triwulanan & Tahunan
              </h2>
              <p className="text-[14px] leading-[1.5] text-[var(--muted)]">
                {readiness.readinessLabel}
              </p>
            </div>
          </div>

          <p
            data-testid="checklist-readiness-percent"
            className="tabular-nums shrink-0 text-[16px] font-bold text-[var(--correct-deep)]"
          >
            {readiness.percent}% siap ({readiness.checkedCount}/
            {readiness.totalCount})
          </p>
        </div>

        <ProgressBar
          value={readiness.percent}
          max={100}
          tone="correct"
          aria-label="Persentase kesiapan ceklis review data OPD"
        />

        <ul className="divide-y divide-[var(--border)]">
          {CHECKLIST_ITEMS.map((item) => {
            const isChecked = checklistById.get(item.id) ?? false;

            return (
              <li key={item.id}>
                <label className="flex min-h-[44px] cursor-pointer items-start gap-3.5 py-3.5 transition-colors hover:bg-[var(--bg-subtle)]/60">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => onToggleChecklist(item.id)}
                    className="focus-ring mt-1 h-5 w-5 shrink-0 cursor-pointer rounded-[4px] border-[1.5px] border-[var(--border-strong)] accent-[var(--correct)]"
                  />
                  <span className="min-w-0 space-y-0.5">
                    <span
                      className={[
                        "block text-[15px] font-semibold leading-[1.45]",
                        isChecked
                          ? "text-[var(--ink)]"
                          : "text-[var(--ink-secondary)]",
                      ].join(" ")}
                    >
                      {item.title}
                    </span>
                    <span className="block text-[13px] leading-[1.45] text-[var(--muted)]">
                      {item.hint}
                    </span>
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </SurfaceCard>

      <SurfaceCard as="section" padding="lg" className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <StatVector
              name="spreadsheet-clean"
              tone="accent"
              className="h-10 w-10 shrink-0"
            />
            <div className="space-y-1">
              <h2 className="font-[family-name:var(--font-display)] text-[20px] font-bold leading-[1.25] text-[var(--ink)]">
                Template Excel & Panduan Ringkas OPD
              </h2>
              <p className="text-[14px] leading-[1.5] text-[var(--muted)]">
                Susun kolom datar tanpa sel gabung agar data langsung siap
                diolah Walidata.
              </p>
            </div>
          </div>

          <TactileButton
            variant="secondary"
            size="sm"
            onClick={openStructureModal}
            className="w-full shrink-0 sm:w-auto"
          >
            Lihat Contoh Struktur
          </TactileButton>
        </div>

        <ul className="divide-y divide-[var(--border)]">
          {EXCEL_TEMPLATES.map((template) => (
            <li
              key={template.id}
              className="flex flex-col gap-1.5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
            >
              <div className="min-w-0 space-y-1">
                <h3 className="text-[16px] font-bold leading-[1.35] text-[var(--ink)]">
                  {template.title}
                </h3>
                <p className="text-[14px] leading-[1.55] text-[var(--ink-secondary)]">
                  {template.description}
                </p>
                <p className="text-[13px] text-[var(--muted)]">
                  {template.guideNote}
                </p>
              </div>
              <span className="shrink-0 text-[13px] font-semibold text-[var(--accent-ink-on-tint)]">
                {template.recommendedFormat}
              </span>
            </li>
          ))}
        </ul>
      </SurfaceCard>

      <SurfaceCard as="section" padding="lg" className="space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3.5">
            <StatVector
              name="clinic-ticket"
              tone={clinicEligibility.isUnlocked ? "correct" : "hint"}
              className="h-11 w-11 shrink-0"
            />
            <div className="space-y-1.5">
              <h2 className="font-[family-name:var(--font-display)] text-[20px] font-bold leading-[1.25] text-[var(--ink)]">
                Tiket Klinik Konsultasi BPS Solok Selatan
              </h2>
              <p className="text-[15px] leading-[1.55] text-[var(--ink-secondary)]">
                {clinicEligibility.statusSummary}
              </p>
              <p className="tabular-nums text-[13px] font-semibold text-[var(--muted)]">
                Progres syarat: Unit 1 Sadar Data{" "}
                {Math.min(completedUnit1Count, 3)}/3 · Konsep inti{" "}
                {Math.min(completedCoreCount, 2)}/2
              </p>
            </div>
          </div>

          {clinicEligibility.isUnlocked ? (
            <p className="rounded-[var(--radius-md)] bg-[var(--correct-tint)] px-4 py-2.5 text-[14px] font-bold text-[var(--correct-deep)]">
              Siap Jadwalkan Sesi 15 Menit
            </p>
          ) : (
            <TactileButton
              variant="primary"
              size="sm"
              onClick={onGoToLearn}
              className="w-full shrink-0 sm:w-auto"
            >
              Lanjutkan Belajar
            </TactileButton>
          )}
        </div>
      </SurfaceCard>

      {isStructureModalOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#0F172A]/45 p-0 sm:items-center sm:p-4"
          onClick={closeStructureModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="excel-structure-title"
            onClick={(event) => event.stopPropagation()}
            className="max-h-[90vh] w-full max-w-[680px] overflow-y-auto rounded-t-[var(--radius-xl)] border-[1.5px] border-[var(--border)] bg-[var(--surface)] p-5 shadow-xl sm:rounded-[var(--radius-xl)] sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-[13px] font-semibold text-[var(--accent-ink-on-tint)]">
                  Panduan Struktur Spreadsheet OPD
                </p>
                <h2
                  id="excel-structure-title"
                  className="font-[family-name:var(--font-display)] text-[20px] font-bold leading-[1.25] text-[var(--ink)]"
                >
                  Perbandingan Tabel Rapi Datar vs Tabel Bermasalah
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeStructureModal}
                className="focus-ring min-h-[44px] rounded-[var(--radius-sm)] px-3 text-[14px] font-semibold text-[var(--muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]"
              >
                Tutup
              </button>
            </div>

            <div className="mt-4 space-y-5">
              <div className="space-y-2 rounded-[var(--radius-lg)] bg-[var(--correct-tint)]/55 p-4">
                <p className="text-[15px] font-bold text-[var(--correct-deep)]">
                  Struktur Rapi Datar (Direkomendasikan)
                </p>
                <p className="text-[14px] leading-[1.5] text-[var(--ink-secondary)]">
                  Satu baris mewakili satu kecamatan dan satu periode, setiap
                  kolom punya nama jelas tanpa sel gabung, serta kolom satuan
                  terpisah.
                </p>
                <div className="overflow-x-auto rounded-[var(--radius-sm)] bg-[var(--surface)]">
                  <table className="w-full min-w-[460px] text-left text-[13px]">
                    <thead className="border-b border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--ink)]">
                      <tr>
                        <th className="px-3 py-2 font-bold">kode_kec</th>
                        <th className="px-3 py-2 font-bold">nama_kecamatan</th>
                        <th className="px-3 py-2 font-bold">tahun</th>
                        <th className="px-3 py-2 font-bold">nilai</th>
                        <th className="px-3 py-2 font-bold">satuan</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border)] tabular-nums text-[var(--ink-secondary)]">
                      <tr>
                        <td className="px-3 py-2">1310010</td>
                        <td className="px-3 py-2">Sangir</td>
                        <td className="px-3 py-2">2026</td>
                        <td className="px-3 py-2">4</td>
                        <td className="px-3 py-2">puskesmas</td>
                      </tr>
                      <tr>
                        <td className="px-3 py-2">1310020</td>
                        <td className="px-3 py-2">Sungai Pagu</td>
                        <td className="px-3 py-2">2026</td>
                        <td className="px-3 py-2">3</td>
                        <td className="px-3 py-2">puskesmas</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="space-y-2 rounded-[var(--radius-lg)] bg-[var(--hint-tint)]/55 p-4">
                <p className="text-[15px] font-bold text-[var(--hint-deep)]">
                  Contoh Bermasalah (Hindari)
                </p>
                <p className="text-[14px] leading-[1.5] text-[var(--ink-secondary)]">
                  Menggabungkan sel judul, mencampur angka dengan teks satuan
                  dalam satu sel, atau mengosongkan kolom tahun menyulitkan
                  pengolahan lintas OPD.
                </p>
                <div className="overflow-x-auto rounded-[var(--radius-sm)] bg-[var(--surface)]">
                  <table className="w-full min-w-[420px] text-left text-[13px]">
                    <thead className="border-b border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--ink)]">
                      <tr>
                        <th colSpan={2} className="px-3 py-2 font-bold">
                          Rekap Layanan (Sel Digabung)
                        </th>
                        <th className="px-3 py-2 font-bold">Keterangan</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border)] text-[var(--ink-secondary)]">
                      <tr>
                        <td className="px-3 py-2">Kec. Sangir</td>
                        <td className="px-3 py-2">4 unit aktif</td>
                        <td className="px-3 py-2">Tahun tidak ditulis</td>
                      </tr>
                      <tr>
                        <td className="px-3 py-2">S. Pagu</td>
                        <td className="px-3 py-2">-</td>
                        <td className="px-3 py-2">
                          Singkatan &amp; tanda strip ambigu
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <TactileButton
                variant="primary"
                onClick={closeStructureModal}
                className="w-full sm:w-auto"
              >
                Tutup Panduan
              </TactileButton>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
