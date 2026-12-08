"use client";

import { useState } from "react";
import {
  getJobAidDisplay,
  getMisconceptionDisplay,
  PLAIN_UI_COPY,
} from "@/domain/curriculum/display-copy";
import type { JobAidId } from "@/domain/job-aids/job-aids";
import {
  exportCoachingClinicAgendaMarkdown,
  type CoachingClinicAgenda,
  type CohortReadinessSnapshot,
} from "@/domain/readiness/readiness-telemetry";
import "./readiness.css";

export interface ReadinessDashboardProps {
  snapshot: CohortReadinessSnapshot;
  agenda: CoachingClinicAgenda;
}

function plainAgendaCopy(raw: string): string {
  return raw
    .replace(/\bDEC-008\b/g, "Catatan: Peran Pelatihan dan Kebijakan Pimpinan")
    .replace(/Kartu Serah Terima JA-01/g, "Kartu Serah Terima 10 Menit")
    .replace(/\bWorked Example Bersama\b/g, "Bedah Kasus Bersama")
    .replace(/\bCoaching Clinic\b/g, "Klinik Data")
    .replace(/\bFT \+ FP \+ FR\b/g, "umpan balik tugas, langkah kerja, dan refleksi mandiri")
    .replace(/\bM-(?:0[1-9]|1[0-5])\b/g, (code) => getMisconceptionDisplay(code).topicLabel)
    .replace(/\bJA-01\b/g, "Kartu Serah Terima")
    .replace(/\bJA-02\b/g, "Formulir Standar Data")
    .replace(/\bJA-03\b/g, "Lembar Kerja Metadata")
    .replace(/\bJA-04\b/g, "Daftar Cek Tabel Rapi")
    .replace(/\bJA-05\b/g, "Daftar Cek Kendali Mutu")
    .replace(/\bJA-06\b/g, "Daftar Cek Privasi Warga")
    .replace(/\bJA-07\b/g, "Referensi 38 Indikator EPSS")
    .replace(/\bJA-08\b/g, "Ringkasan Pimpinan");
}

function formatPercent(rate: number): string {
  return `${Math.round(rate * 100)}%`;
}

function resolvePlainToolName(code: string): string {
  const knownIds: readonly JobAidId[] = [
    "JA-01",
    "JA-02",
    "JA-03",
    "JA-04",
    "JA-05",
    "JA-06",
    "JA-07",
    "JA-08",
  ];
  if (knownIds.includes(code as JobAidId)) {
    return getJobAidDisplay(code as JobAidId).shortTitle;
  }
  return "Alat Kerja OPD";
}

export function ReadinessDashboard({
  snapshot,
  agenda,
}: ReadinessDashboardProps) {
  const [checkedSegments, setCheckedSegments] = useState<
    Record<string, boolean>
  >({});

  function toggleSegment(minuteRange: string) {
    setCheckedSegments((prev) => ({
      ...prev,
      [minuteRange]: !prev[minuteRange],
    }));
  }

  function handlePrintAgenda() {
    window.print();
  }

  function handleDownloadAgendaMarkdown() {
    const markdown = exportCoachingClinicAgendaMarkdown(agenda);
    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `panduan-klinik-data-${snapshot.cohortId}.md`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  }

  const waveList = snapshot.tier2.waves;
  const pathwaySplit = snapshot.tier1.pathwaySplit;
  const isPrivacyMasked =
    snapshot.cohortMetricsSuppressed ||
    snapshot.distinctLearnerCount < snapshot.minPrivacyThreshold;

  return (
    <div className="rd-shell">
      <section className="ps-stage rd-hero" aria-label="Ringkasan kesiapan tim OPD">
        <div className="rd-hero-copy">
          <div className="rd-pill-row">
            <span className="ps-pill ps-pill--sky">DATA ANONIM TIM OPD</span>
            <span className="ps-pill ps-pill--soft">
              Peserta Terdata: {snapshot.distinctLearnerCount} Orang
            </span>
          </div>
          <h1 className="rd-title">KESIAPAN TIM &amp; KLINIK DATA</h1>
          <p className="rd-subtitle">
            {snapshot.opdLabel}: Ringkasan anonim kemajuan tim OPD Anda dan panduan
            sesi Klinik Data 90 menit bersama Walidata dan BPS.
          </p>
        </div>

        <div className="rd-hero-actions rd-no-print">
          <button
            type="button"
            className="ps-btn"
            onClick={handlePrintAgenda}
          >
            Cetak Agenda Klinik (PDF)
          </button>
          <button
            type="button"
            className="ps-btn ps-btn--secondary"
            onClick={handleDownloadAgendaMarkdown}
          >
            Unduh Agenda (.md)
          </button>
        </div>
      </section>

      {/* Permanent Non-Dismissible Structural Accountability Notice */}
      <section
        className="ps-notice-box rd-structural-notice"
        role="region"
        aria-label="Catatan Peran Pelatihan dan Kebijakan Pimpinan"
      >
        <h2 className="rd-notice-title">
          Catatan: Peran Pelatihan dan Kebijakan Pimpinan
        </h2>
        <p className="rd-notice-text">{PLAIN_UI_COPY.structuralNoticeBody}</p>
      </section>

      <section className="rd-cohort-section" aria-label="Ringkasan anonim kesiapan tim OPD">
        {isPrivacyMasked ? (
          <div className="rd-privacy-shield" role="status">
            <strong>Perlindungan Privasi Tim Aktif (Minimal {snapshot.minPrivacyThreshold} Peserta)</strong>
            <p className="rd-privacy-shield-text">
              Rincian sebaran dan topik tersulit disembunyikan sementara demi menjaga
              privasi rekan kerja hingga minimal {snapshot.minPrivacyThreshold} orang
              di OPD Anda tercatat.
            </p>
          </div>
        ) : null}

        <div className="rd-tier-grid">
          {/* Card 1: Pemetaan Awal */}
          <article className="rd-card" aria-label="Pemetaan Awal">
            <div className="rd-card-head">
              <span className="ps-pill ps-pill--lime">PEMETAAN AWAL</span>
            </div>
            <h2 className="rd-card-title">Sebaran Jalur &amp; Topik yang Perlu Penguatan</h2>

            {isPrivacyMasked || pathwaySplit === null ? (
              <div className="rd-masked-box" role="status">
                Disembunyikan (n &lt; {snapshot.minPrivacyThreshold}) agar profil
                individu tidak dapat diidentifikasi.
              </div>
            ) : (
              <div className="rd-stat-grid">
                <div className="rd-stat-box">
                  <span className="rd-stat-label">Jalur Lengkap</span>
                  <span className="rd-stat-value">{pathwaySplit.novice}</span>
                </div>
                <div className="rd-stat-box">
                  <span className="rd-stat-label">Jalur Praktis</span>
                  <span className="rd-stat-value">{pathwaySplit.intermediate}</span>
                </div>
                <div className="rd-stat-box">
                  <span className="rd-stat-label">Jalur Cepat</span>
                  <span className="rd-stat-value">{pathwaySplit.bypass}</span>
                </div>
                <div className="rd-stat-box">
                  <span className="rd-stat-label">Ringkasan Pimpinan</span>
                  <span className="rd-stat-value">{pathwaySplit.executive}</span>
                </div>
              </div>
            )}

            {snapshot.hotspotsSuppressed ? (
              <p className="rd-muted">
                Daftar topik yang paling sering keliru akan muncul otomatis setelah
                minimal {snapshot.minPrivacyThreshold} peserta di OPD menyelesaikan
                cek awal.
              </p>
            ) : snapshot.tier1.misconceptionHotspots.length === 0 ? (
              <p className="rd-muted">
                Belum ada topik keliru yang melewati ambang agregat{" "}
                {snapshot.minPrivacyThreshold} peserta pada kelompok ini
                {snapshot.tier1.suppressedSmallCellCount > 0
                  ? ` (${snapshot.tier1.suppressedSmallCellCount} kelompok kecil di bawah ${snapshot.minPrivacyThreshold} orang disembunyikan demi privasi).`
                  : "."}
              </p>
            ) : (
              <ul className="rd-hotspot-list">
                {snapshot.tier1.misconceptionHotspots.map((hotspot) => {
                  const topicCopy = getMisconceptionDisplay(hotspot.misconceptionId);
                  return (
                    <li key={hotspot.misconceptionId} className="rd-hotspot-item">
                      <div className="rd-row-top">
                        <strong className="rd-hotspot-name">
                          {topicCopy.topicLabel}
                        </strong>
                        <span className="ps-pill ps-pill--soft">
                          {hotspot.affectedCount} orang ({formatPercent(hotspot.prevalenceRate)})
                        </span>
                      </div>
                      <p className="rd-muted">{hotspot.correctionSummary}</p>
                    </li>
                  );
                })}
              </ul>
            )}
          </article>

          {/* Card 2: Daya Ingat Materi */}
          <article className="rd-card" aria-label="Daya Ingat Materi">
            <div className="rd-card-head">
              <span className="ps-pill ps-pill--yellow">DAYA INGAT MATERI</span>
            </div>
            <h2 className="rd-card-title">
              Ketahanan Pemahaman (Hari +7, +21, dan +60)
            </h2>
            <p className="rd-muted">
              Mengukur konsistensi pemahaman staf pada latihan pengingat berkala.
              {!isPrivacyMasked &&
              snapshot.tier2.overallRemediationRatePercent !== null
                ? ` Rata-rata pemulihan pemahaman: ${snapshot.tier2.overallRemediationRatePercent}%.`
                : ""}
            </p>

            {isPrivacyMasked || waveList.length === 0 ? (
              <div className="rd-masked-box" role="status">
                Disembunyikan (n &lt; {snapshot.minPrivacyThreshold}) hingga minimal{" "}
                {snapshot.minPrivacyThreshold} peserta terdata.
              </div>
            ) : (
              <ul className="rd-wave-list">
                {waveList.map((wave) => (
                  <li key={wave.wave} className="rd-wave-item">
                    <div className="rd-row-top">
                      <span className="ps-pill ps-pill--soft">{wave.label}</span>
                      <span className="rd-stat-sub">
                        {wave.remediatedCount}/{wave.totalAttempts} tuntas (
                        {formatPercent(wave.remediationRate)})
                      </span>
                    </div>
                    <div className="rd-bar-track" aria-hidden="true">
                      <div
                        className="rd-bar-fill rd-bar-fill--lime"
                        style={{
                          width: `${Math.round(wave.remediationRate * 100)}%`,
                        }}
                      />
                    </div>
                    <span className="rd-muted">
                      Ketepatan percobaan pertama: {wave.firstAttemptCorrectCount}/
                      {wave.totalAttempts} (
                      {formatPercent(wave.firstAttemptAccuracyRate)})
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </article>

          {/* Card 3: Kelulusan Praktik & Karya 20 JP */}
          <article className="rd-card" aria-label="Kelulusan Praktik dan Karya 20 JP">
            <div className="rd-card-head">
              <span className="ps-pill ps-pill--sky">KELULUSAN &amp; KARYA 20 JP</span>
            </div>
            <h2 className="rd-card-title">Kelulusan Praktik &amp; Karya 20 JP</h2>

            {isPrivacyMasked || snapshot.tier3.capstone3APassedCount === null ? (
              <div className="rd-masked-box" role="status">
                Disembunyikan (n &lt; {snapshot.minPrivacyThreshold}). Jumlah kelulusan
                ujian, karya nyata, dan 20 JP tampil setelah minimal{" "}
                {snapshot.minPrivacyThreshold} peserta tercatat.
              </div>
            ) : (
              <>
                <div className="rd-stat-grid">
                  <div className="rd-stat-box">
                    <span className="rd-stat-label">Lulus Ujian Audit Kasus</span>
                    <span className="rd-stat-value">
                      {snapshot.tier3.capstone3APassedCount}
                    </span>
                  </div>
                  <div className="rd-stat-box">
                    <span className="rd-stat-label">Dokumen Kerja Lolos</span>
                    <span className="rd-stat-value">
                      {snapshot.tier3.portfolio3BPassedCount}
                    </span>
                  </div>
                  <div className="rd-stat-box">
                    <span className="rd-stat-label">Tuntas 2x Klinik Data</span>
                    <span className="rd-stat-value">
                      {snapshot.tier3.coachingClinicCompletedCount}
                    </span>
                  </div>
                  <div className="rd-stat-box">
                    <span className="rd-stat-label">Memenuhi Syarat 20 JP</span>
                    <span className="rd-stat-value">
                      {snapshot.tier3.jp20EligibleCount}
                    </span>
                  </div>
                </div>

                {snapshot.tier3.privacyGateFailedCount !== null &&
                snapshot.tier3.privacyGateFailedCount > 0 ? (
                  <div className="rd-masked-box">
                    Terdapat {snapshot.tier3.privacyGateFailedCount} draf dokumen
                    yang masih tertahan pemeriksaan privasi data warga. Perbaikan wajib
                    dilakukan sebelum pengakuan 20 JP diterbitkan.
                  </div>
                ) : (
                  <p className="rd-muted">
                    Pemeriksaan privasi berlaku sebagai syarat mutlak: bebas NIK 16
                    digit dan bebas rincian sel kecil terbuka.
                  </p>
                )}
              </>
            )}
          </article>

          {/* Card 4: Kesiapan Berkas OPD */}
          <article className="rd-card" aria-label="Kesiapan Berkas OPD">
            <div className="rd-card-head">
              <span className="ps-pill ps-pill--magenta">KESIAPAN BERKAS OPD</span>
            </div>
            <h2 className="rd-card-title">Dampak Kerja Nyata (60 sampai 180 Hari)</h2>

            {snapshot.tier4.totalOpdRecords === 0 ? (
              <p className="rd-muted">
                Belum ada catatan pemeriksaan objektif dari Walidata atau portal
                evaluasi dalam rentang 60 sampai 180 hari untuk OPD ini. Catatan ini
                diisi dari hasil pemeriksaan berkas nyata, kelengkapan laporan unit,
                jadwal rilis, dan arsip serah terima mutasi.
              </p>
            ) : (
              <div className="rd-stat-grid">
                <div className="rd-stat-box">
                  <span className="rd-stat-label">Lolos Sekali Periksa Walidata</span>
                  <span className="rd-stat-value">
                    {snapshot.tier4.firstPassWalidataRate}%
                  </span>
                </div>
                <div className="rd-stat-box">
                  <span className="rd-stat-label">Kelengkapan Laporan Unit</span>
                  <span className="rd-stat-value">
                    {formatPercent(snapshot.tier4.log44CompleteRate)}
                  </span>
                </div>
                <div className="rd-stat-box">
                  <span className="rd-stat-label">Jadwal Rilis Terbit</span>
                  <span className="rd-stat-value">
                    {formatPercent(snapshot.tier4.arcPublishedRate)}
                  </span>
                </div>
                <div className="rd-stat-box">
                  <span className="rd-stat-label">Evaluasi Tahunan &amp; Serah Terima</span>
                  <span className="rd-stat-value">
                    {formatPercent(snapshot.tier4.annualReviewMinutesRate)}
                  </span>
                  <span className="rd-stat-sub">
                    Serah terima mutasi:{" "}
                    {formatPercent(snapshot.tier4.mutasiHandoverRate)}
                  </span>
                </div>
              </div>
            )}
          </article>
        </div>
      </section>

      {/* Panduan Sesi Klinik Data (90 Menit) */}
      <section
        className="ps-stage rd-panel"
        aria-label={PLAIN_UI_COPY.clinicGuideTitle}
      >
        <div className="rd-panel-head">
          <div>
            <h2 className="rd-section-title">{PLAIN_UI_COPY.clinicGuideTitle}</h2>
            <p className="rd-muted">
              Panduan terstruktur bagi Walidata dan Pembina Data BPS untuk mendampingi
              tim OPD merapikan dokumen kerja nyata dalam satu sesi 90 menit.
            </p>
          </div>
          <span className="ps-pill ps-pill--lime">
            {agenda.totalDurationMinutes} Menit
          </span>
        </div>

        <ol className="rd-agenda-list">
          {agenda.segments.map((seg) => {
            const isChecked = Boolean(checkedSegments[seg.minuteRange]);
            return (
              <li
                key={seg.minuteRange}
                className={`rd-agenda-segment${isChecked ? " is-checked" : ""}`}
              >
                <div className="rd-row-top">
                  <div className="rd-agenda-title-group">
                    <span className="ps-pill ps-pill--dark">
                      {seg.minuteRange} ({seg.durationMinutes} mnt)
                    </span>
                    <strong className="rd-card-title">
                      {plainAgendaCopy(seg.title)}
                    </strong>
                  </div>

                  <button
                    type="button"
                    className="rd-agenda-toggle rd-no-print"
                    aria-pressed={isChecked}
                    onClick={() => toggleSegment(seg.minuteRange)}
                  >
                    {isChecked ? "Selesai Dibahas" : "Tandai Selesai"}
                  </button>
                </div>

                <p className="rd-muted">{plainAgendaCopy(seg.facilitatorAction)}</p>

                <div className="rd-pill-row">
                  {seg.linkedJobAids.map((ja) => (
                    <span key={ja} className="rd-meta-chip rd-meta-chip--tool">
                      Alat: {resolvePlainToolName(ja)}
                    </span>
                  ))}
                  {agenda.usesHotspots &&
                    seg.targetMisconceptions.map((mId) => (
                      <span key={mId} className="rd-meta-chip rd-meta-chip--topic">
                        Fokus: {getMisconceptionDisplay(mId).topicLabel}
                      </span>
                    ))}
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
