"use client";

import { useState } from "react";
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

function formatPercent(rate: number): string {
  return `${Math.round(rate * 100)}%`;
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
    anchor.download = `coaching-clinic-format-c-${snapshot.cohortId}.md`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  }

  const waveList = snapshot.tier2.waves;
  const pathwaySplit = snapshot.tier1.pathwaySplit;
  const privacyHeldMessage = `Ditahan demi privasi kohort (n < ${snapshot.minPrivacyThreshold}).`;

  return (
    <div className="rd-shell">
      <section className="rd-hero" aria-label="Ringkasan kesiapan kohort OPD">
        <div className="rd-hero-copy">
          <span className="rd-kicker">
            Ringkasan Kesiapan Kohort | Ambang Privasi n &gt;= {snapshot.minPrivacyThreshold}
          </span>
          <h1 className="rd-title">Kesiapan Statistik Sektoral OPD</h1>
          <p className="rd-subtitle">
            {snapshot.opdLabel}: Pemantauan kapabilitas Tier 1 sampai Tier 4
            dalam agregat anonim OPD berbasis bukti kerja dan verifikasi
            kompetensi.
          </p>
        </div>

        <div className="rd-hero-actions rd-no-print">
          <button
            type="button"
            className="rd-btn-primary"
            onClick={handlePrintAgenda}
          >
            Cetak Agenda Klinik (PDF)
          </button>
          <button
            type="button"
            className="rd-btn-secondary"
            onClick={handleDownloadAgendaMarkdown}
          >
            Unduh Agenda Format C (.md)
          </button>
        </div>
      </section>

      <section
        className="rd-dec008-banner"
        role="region"
        aria-label="Pemberitahuan Akuntabilitas Struktural DEC-008"
      >
        <div className="rd-dec008-head">
          <span className="rd-dec008-tag">
            {snapshot.structuralNotice.code} Wajib Tampil Permanen
          </span>
        </div>
        <h2 className="rd-dec008-title">
          Batas Akuntabilitas Struktural (DEC-008)
        </h2>
        <p className="rd-dec008-text">{snapshot.structuralNotice.text}</p>
      </section>

      <section className="rd-panel" aria-label="Agregat Kesiapan Tier 1 sampai Tier 4">
        <div className="rd-panel-head">
          <h2 className="rd-section-title">
            Indikator Kesiapan Tier 1 sampai Tier 4 (Anonim)
          </h2>
          <span className="rd-code-badge">
            Staf Terdata: n = {snapshot.distinctLearnerCount}
          </span>
        </div>

        <div className="rd-tier-grid">
          <article className="rd-card" aria-label="Tier 1 Diagnostik dan Hotspot Miskonsepsi">
            <div className="rd-card-head">
              <span className="rd-tier-pill rd-tier-pill--lime">
                Tier 1 | Diagnostik MOD-00
              </span>
            </div>
            <h3 className="rd-card-title">
              Sebaran Jalur &amp; Hotspot Miskonsepsi (M-01..M-15)
            </h3>

            {snapshot.cohortMetricsSuppressed || pathwaySplit === null ? (
              <div className="rd-privacy-notice" role="status">
                {privacyHeldMessage} Sebaran jalur penempatan awal ditahan agar
                profil staf tidak dapat diidentifikasi.
              </div>
            ) : (
              <div className="rd-stat-grid">
                <div className="rd-stat-box">
                  <span className="rd-stat-label">Jalur Penuh (Kompromin)</span>
                  <span className="rd-stat-value">{pathwaySplit.novice}</span>
                </div>
                <div className="rd-stat-box">
                  <span className="rd-stat-label">Jalur Pelengkapan</span>
                  <span className="rd-stat-value">
                    {pathwaySplit.intermediate}
                  </span>
                </div>
                <div className="rd-stat-box">
                  <span className="rd-stat-label">Akselerasi Bypass</span>
                  <span className="rd-stat-value">{pathwaySplit.bypass}</span>
                </div>
                <div className="rd-stat-box">
                  <span className="rd-stat-label">Eksekutif (JA-08)</span>
                  <span className="rd-stat-value">
                    {pathwaySplit.executive}
                  </span>
                </div>
              </div>
            )}

            <div className="rd-privacy-notice" role="status">
              {snapshot.privacyExplanation}
            </div>

            {snapshot.hotspotsSuppressed ? (
              <p className="rd-muted">
                Daftar hotspot M-01 sampai M-15 ditahan hingga minimal{" "}
                {snapshot.minPrivacyThreshold} staf berbeda di OPD menyelesaikan
                penempatan awal agar tidak ada pegawai yang dapat diidentifikasi.
              </p>
            ) : snapshot.tier1.misconceptionHotspots.length === 0 ? (
              <p className="rd-muted">
                Belum ada miskonsepsi yang melewati ambang agregat{" "}
                {snapshot.minPrivacyThreshold} staf pada kohort ini
                {snapshot.tier1.suppressedSmallCellCount > 0
                  ? ` (${snapshot.tier1.suppressedSmallCellCount} sel kecil < ${snapshot.minPrivacyThreshold} disembunyikan demi privasi).`
                  : "."}
              </p>
            ) : (
              <ul className="rd-hotspot-list">
                {snapshot.tier1.misconceptionHotspots.map((hotspot) => (
                  <li key={hotspot.misconceptionId} className="rd-hotspot-item">
                    <div className="rd-row-top">
                      <span className="rd-code-badge rd-code-badge--dark">
                        {hotspot.misconceptionId}
                      </span>
                      <span className="rd-stat-sub">
                        {hotspot.affectedCount} staf ({formatPercent(hotspot.prevalenceRate)})
                      </span>
                    </div>
                    <p className="rd-muted">{hotspot.claimSummary}</p>
                    <p className="rd-muted">
                      <strong>Koreksi baku:</strong> {hotspot.correctionSummary}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </article>

          <article className="rd-card" aria-label="Tier 2 Retensi Jeda">
            <div className="rd-card-head">
              <span className="rd-tier-pill rd-tier-pill--yellow">
                Tier 2 | Retensi Jeda
              </span>
            </div>
            <h3 className="rd-card-title">
              Ketahanan Konsep Hari +7, +21, dan +60
            </h3>
            <p className="rd-muted">
              Mengukur persentase perbaikan miskonsepsi lintas gelombang dengan
              dukungan pemulihan konseptual berkelanjutan.
              {!snapshot.cohortMetricsSuppressed &&
              snapshot.tier2.overallRemediationRatePercent !== null
                ? ` Rata-rata pemulihan keseluruhan: ${snapshot.tier2.overallRemediationRatePercent}%.`
                : ""}
            </p>

            {snapshot.cohortMetricsSuppressed || waveList.length === 0 ? (
              <div className="rd-privacy-notice" role="status">
                {privacyHeldMessage} Data retensi Hari +7, +21, dan +60 hanya
                ditampilkan setelah minimal {snapshot.minPrivacyThreshold} staf
                terdata.
              </div>
            ) : (
              <ul className="rd-wave-list">
                {waveList.map((wave) => (
                  <li key={wave.wave} className="rd-wave-item">
                    <div className="rd-row-top">
                      <span className="rd-code-badge">{wave.label}</span>
                      <span className="rd-stat-sub">
                        {wave.remediatedCount}/{wave.totalAttempts} pulih (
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
                      Akurasi percobaan pertama: {wave.firstAttemptCorrectCount}/
                      {wave.totalAttempts} (
                      {formatPercent(wave.firstAttemptAccuracyRate)})
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </article>

          <article className="rd-card" aria-label="Tier 3 Verifikasi Kompetensi 20 JP">
            <div className="rd-card-head">
              <span className="rd-tier-pill rd-tier-pill--sky">
                Tier 3 | Kompetensi 20 JP
              </span>
            </div>
            <h3 className="rd-card-title">
              Indikator Kesiapan Berbasis Bukti PerLAN 6/2023
            </h3>

            {snapshot.cohortMetricsSuppressed ||
            snapshot.tier3.capstone3APassedCount === null ? (
              <div className="rd-privacy-notice" role="status">
                {privacyHeldMessage} Agregat kelulusan Tier 3A, portofolio Tier
                3B, dan kelayakan 20 JP disembunyikan hingga jumlah kohort
                memenuhi ambang privasi.
              </div>
            ) : (
              <>
                <div className="rd-stat-grid">
                  <div className="rd-stat-box">
                    <span className="rd-stat-label">
                      Lulus Kapston Tier 3A (&gt;= 75)
                    </span>
                    <span className="rd-stat-value">
                      {snapshot.tier3.capstone3APassedCount}
                    </span>
                  </div>
                  <div className="rd-stat-box">
                    <span className="rd-stat-label">
                      Lulus Karya Nyata Tier 3B
                    </span>
                    <span className="rd-stat-value">
                      {snapshot.tier3.portfolio3BPassedCount}
                    </span>
                  </div>
                  <div className="rd-stat-box">
                    <span className="rd-stat-label">
                      Tuntas 2 Coaching Clinic
                    </span>
                    <span className="rd-stat-value">
                      {snapshot.tier3.coachingClinicCompletedCount}
                    </span>
                  </div>
                  <div className="rd-stat-box">
                    <span className="rd-stat-label">
                      Memenuhi Sertifikat 20 JP
                    </span>
                    <span className="rd-stat-value">
                      {snapshot.tier3.jp20EligibleCount}
                    </span>
                  </div>
                </div>

                {snapshot.tier3.privacyGateFailedCount !== null &&
                snapshot.tier3.privacyGateFailedCount > 0 ? (
                  <div className="rd-privacy-notice">
                    Terdapat {snapshot.tier3.privacyGateFailedCount} draf
                    portofolio yang tertahan di Kriteria 4 Kontrol Kerahasiaan
                    (JA-06). Perbaikan wajib dilakukan sebelum pengakuan 20 JP
                    diterbitkan.
                  </div>
                ) : (
                  <p className="rd-muted">
                    Kriteria 4 Kontrol Kerahasiaan (JA-06) berlaku sebagai
                    gerbang mutlak: nol NIK dan nol sel kecil terbuka.
                  </p>
                )}
              </>
            )}
          </article>

          <article className="rd-card" aria-label="Tier 4 Transfer Tempat Kerja 60-180 Hari">
            <div className="rd-card-head">
              <span className="rd-tier-pill rd-tier-pill--magenta">
                Tier 4 | Transfer Kerja
              </span>
            </div>
            <h3 className="rd-card-title">
              {snapshot.tier4.measurementWindowLabel}
            </h3>

            {snapshot.tier4.totalOpdRecords === 0 ? (
              <p className="rd-muted">
                Belum ada catatan verifikasi objektif Walidata atau SIMBATIK pada
                jendela 60-180 hari untuk OPD ini. Data transfer kerja diisi
                dari catatan pengembalian Portal SDI, log 4.4, rilis ARC, dan
                arsip serah terima JA-01 (bukan swa-lapor peserta).
              </p>
            ) : (
              <div className="rd-stat-grid">
                <div className="rd-stat-box">
                  <span className="rd-stat-label">First-Pass Walidata</span>
                  <span className="rd-stat-value">
                    {snapshot.tier4.firstPassWalidataRate}%
                  </span>
                </div>
                <div className="rd-stat-box">
                  <span className="rd-stat-label">Log Kelengkapan 4.4</span>
                  <span className="rd-stat-value">
                    {formatPercent(snapshot.tier4.log44CompleteRate)}
                  </span>
                </div>
                <div className="rd-stat-box">
                  <span className="rd-stat-label">ARC Terbit</span>
                  <span className="rd-stat-value">
                    {formatPercent(snapshot.tier4.arcPublishedRate)}
                  </span>
                </div>
                <div className="rd-stat-box">
                  <span className="rd-stat-label">Reviu Tahunan &amp; JA-01</span>
                  <span className="rd-stat-value">
                    {formatPercent(snapshot.tier4.annualReviewMinutesRate)}
                  </span>
                  <span className="rd-stat-sub">
                    Serah terima mutasi: {formatPercent(snapshot.tier4.mutasiHandoverRate)}
                  </span>
                </div>
              </div>
            )}
          </article>
        </div>
      </section>

      <section
        className="rd-panel"
        aria-label="Agenda Coaching Clinic 90 Menit Format C"
      >
        <div className="rd-panel-head">
          <div>
            <h2 className="rd-section-title">{agenda.title}</h2>
            <p className="rd-muted">{agenda.privacyNote}</p>
          </div>
          <span className="rd-code-badge rd-code-badge--lime">
            {agenda.formatCode} | {agenda.totalDurationMinutes} Menit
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
                  <div className="rd-hero-actions">
                    <span className="rd-code-badge rd-code-badge--dark">
                      {seg.minuteRange} ({seg.durationMinutes} mnt)
                    </span>
                    <span className="rd-card-title">{seg.title}</span>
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

                <p className="rd-muted">{seg.facilitatorAction}</p>

                <div className="rd-hero-actions">
                  {seg.linkedJobAids.map((ja) => (
                    <span key={ja} className="rd-code-badge rd-code-badge--sky">
                      {ja}
                    </span>
                  ))}
                  {agenda.usesHotspots &&
                    seg.targetMisconceptions.map((mId) => (
                      <span key={mId} className="rd-code-badge rd-code-badge--yellow">
                        Fokus {mId}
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
