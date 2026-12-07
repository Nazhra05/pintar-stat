"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import type { SavedWorkplacePortfolioSummary } from "@/app/alat-bantu/actions";
import type { RoleTier } from "@/domain/curriculum/types";
import {
  CURRENT_JOB_AID_VERSION,
  filterEpssMatrix,
  type Ja01MutasiInput,
  type Ja02SdsInput,
  type Ja03MetadataInput,
  type JobAidId,
} from "@/domain/job-aids/job-aids";
import { scanCitizenMicrodata } from "@/domain/job-aids/privacy-guard";
import { createLocalLearningStore } from "@/infrastructure/offline/local-store";
import { JobAidBuilders } from "@/components/job-aids/job-aid-builders";
import { Tier3bPackager } from "@/components/job-aids/tier-3b-packager";
import "@/components/job-aids/job-aids.css";

export interface JobAidCompanionProps {
  opdName: string;
  tier3aPassed: boolean;
  initialPortfolios: readonly SavedWorkplacePortfolioSummary[];
}

type CompanionTab = "matrix" | "builders" | "tier3b";

const COMPANION_DRAFT_KEY = "b07-companion";
const EMPTY_CHECKED_IDS: Record<string, boolean> = {};
const emptySubscribe = () => () => {};

type CompanionDraftBundle = {
  ja01: Ja01MutasiInput;
  ja02: Ja02SdsInput;
  ja03: Ja03MetadataInput;
  checkedIds: Record<string, boolean>;
};

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function loadCachedCompanionDrafts(): Partial<CompanionDraftBundle> | null {
  try {
    const store = createLocalLearningStore(window.localStorage);
    const state = store.load();
    const cached = state.jobAidDrafts[COMPANION_DRAFT_KEY];
    if (!isPlainRecord(cached)) return null;
    return {
      ja01: isPlainRecord(cached.ja01)
        ? (cached.ja01 as unknown as Ja01MutasiInput)
        : undefined,
      ja02: isPlainRecord(cached.ja02)
        ? (cached.ja02 as unknown as Ja02SdsInput)
        : undefined,
      ja03: isPlainRecord(cached.ja03)
        ? (cached.ja03 as unknown as Ja03MetadataInput)
        : undefined,
      checkedIds: isPlainRecord(cached.checkedIds)
        ? (cached.checkedIds as Record<string, boolean>)
        : undefined,
    };
  } catch {
    return null;
  }
}

function saveCompanionDrafts(payload: CompanionDraftBundle): void {
  const scan = scanCitizenMicrodata(payload);
  if (!scan.clean) return;

  try {
    const store = createLocalLearningStore(window.localStorage);
    const current = store.load();
    store.save({
      ...current,
      jobAidDrafts: {
        ...current.jobAidDrafts,
        [COMPANION_DRAFT_KEY]: payload,
      },
    });
  } catch {
    // Offline storage quota/availability is best-effort.
  }
}

function createDefaultJa01(opdName: string): Ja01MutasiInput {
  return {
    datasetTitle: "Cakupan Layanan Prioritas OPD",
    opdName,
    walidataPendukung: `Sekretariat / Subbag Program ${opdName}`,
    contactPerson: "Kasubbag Program (Ext. 104) / Walidata Diskominfo",
    collectionMethod: "Kompromin (Kompilasi Produk Administrasi)",
    folderUrl: "https://portal.solsel.go.id/arsip/opd/dataset-prioritas",
    romanticStatus: "Terdaftar (Rekomendasi BPS Kab. Solok Selatan)",
    arcReleaseDate: "2026-12-15",
    lateUnits: "Belum ada unit terlambat (Pantau Gate 2 GSBPM 4.4)",
    contentVersion: CURRENT_JOB_AID_VERSION,
  };
}

function createDefaultJa02(): Ja02SdsInput {
  return {
    indicatorName: "Persentase Layanan Dasar Terpenuhi",
    konsep: "Penerima Layanan Dasar OPD Sesuai Standar Pelayanan Minimal",
    definisi:
      "Penduduk atau unit sasaran terdaftar pada register resmi OPD yang menerima layanan lengkap dalam tahun anggaran berjalan dibagi total sasaran dikali 100%.",
    klasifikasi: "Kecamatan (Kode Wilayah Kemendagri-Wilkerstat)",
    ukuran: "Persentase",
    satuan: "Persen (%)",
    sdsnReference: "INDAH-SDSN-2026",
  };
}

function createDefaultJa03(opdName: string): Ja03MetadataInput {
  return {
    contentVersion: CURRENT_JOB_AID_VERSION,
    turnoverContinuityNote:
      "Draf disimpan di folder bersama Subbag Program agar staf pengganti pasca-mutasi dapat langsung menelusuri rumus dan berkas sumber.",
    msKeg: {
      namaKegiatan: `Kompilasi Data Sektoral ${opdName} 2026`,
      penyelenggara: opdName,
      tujuan: "Menyediakan data sektoral akurat untuk perencanaan daerah dan EPSS",
      periode: "Triwulanan (Januari s.d. Desember 2026)",
      cakupanWilayah: "7 Kecamatan di Kabupaten Solok Selatan",
      metodologiPengumpulan: "Kompilasi Produk Administrasi (Kompromin) lintas unit",
      rancanganPengolahan: "Audit kelengkapan 4.4, kode referensi seragam, dan Gate 1-3",
      levelEstimasi: "Kecamatan",
      analisis: "Analisis deskriptif capaian antar-kecamatan dan perbandingan tahunan",
    },
    msVar: {
      kodeKegiatan: "KEG-OPD-2026-01",
      namaVariabel: "Status Pemenuhan Layanan",
      alias: "status_layanan",
      konsep: "Pemenuhan Standar Layanan Dasar",
      definisi: "Status terpenuhinya layanan sesuai ketentuan program tahun berjalan",
      referensiPemilihan: "Peraturan Teknis Sektoral dan Perpres 39/2019",
      referensiWaktu: "Tahun kalender 2026",
      tipeData: "Kategorik",
      domainValue: "1 = Terpenuhi; 2 = Belum Terpenuhi",
      aturanValidasi: "Nilai wajib 1 atau 2; unit belum lapor diisi NA bukan 0",
      sumberAdmin: "Register Administrasi Unit Layanan OPD",
      aksesUmum: "Tidak (agregat level kecamatan saja yang dibuka)",
    },
    msInd: {
      namaIndikator: "Persentase Layanan Dasar Terpenuhi",
      konsep: "Layanan Dasar Terpenuhi",
      definisi: "Rasio sasaran yang terpenuhi layanannya terhadap total sasaran",
      interpretasi: "Semakin tinggi persentase menunjukkan pemerataan layanan makin baik",
      metodePenghitungan: "(Jumlah sasaran terpenuhi / Total sasaran) x 100%",
      ukuran: "Persentase",
      satuan: "Persen (%)",
      klasifikasi: "Kecamatan (Kode Kemendagri-Wilkerstat)",
      publikasiKetersediaan: "Portal Satu Data Solok Selatan",
      namaIndikatorPembangun: "Tidak ada (indikator tunggal)",
      kodeKegiatanPembangun: "KEG-OPD-2026-01",
      namaVariabelPembangun: "status_layanan",
      levelEstimasi: "Kecamatan",
      aksesUmum: "Ya (tabel agregat kecamatan terbuka)",
    },
  };
}

export function JobAidCompanion({
  opdName,
  tier3aPassed,
  initialPortfolios,
}: JobAidCompanionProps) {
  const [activeTab, setActiveTab] = useState<CompanionTab>("matrix");
  const [selectedJa, setSelectedJa] = useState<JobAidId>("JA-01");

  // EPSS Matrix filters
  const [query, setQuery] = useState("");
  const [domainId, setDomainId] = useState<1 | 2 | 3 | 4 | 5 | "all">("all");
  const [roleTier, setRoleTier] = useState<RoleTier | "all">("all");
  const [sortByWeight, setSortByWeight] = useState<"desc" | "asc" | "code">("desc");

  // Offline-cached drafts for JA-01..08 (client-only snapshot avoids SSR mismatch and effect setState)
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const defaultJa01 = useMemo(() => createDefaultJa01(opdName), [opdName]);
  const defaultJa02 = useMemo(() => createDefaultJa02(), []);
  const defaultJa03 = useMemo(() => createDefaultJa03(opdName), [opdName]);

  const cachedDrafts = useMemo(
    () => (isClient ? loadCachedCompanionDrafts() : null),
    [isClient],
  );

  const [ja01Override, setJa01Override] = useState<Ja01MutasiInput | null>(null);
  const [ja02Override, setJa02Override] = useState<Ja02SdsInput | null>(null);
  const [ja03Override, setJa03Override] = useState<Ja03MetadataInput | null>(null);
  const [checkedIdsOverride, setCheckedIdsOverride] = useState<Record<string, boolean> | null>(null);

  const ja01Draft = ja01Override ?? cachedDrafts?.ja01 ?? defaultJa01;
  const ja02Draft = ja02Override ?? cachedDrafts?.ja02 ?? defaultJa02;
  const ja03Draft = ja03Override ?? cachedDrafts?.ja03 ?? defaultJa03;
  const checkedIds = checkedIdsOverride ?? cachedDrafts?.checkedIds ?? EMPTY_CHECKED_IDS;

  const filteredIndicators = useMemo(
    () =>
      filterEpssMatrix({
        query,
        domainId,
        roleTier,
        sortByWeight,
      }),
    [query, domainId, roleTier, sortByWeight],
  );

  function handleChangeJa01(next: Ja01MutasiInput) {
    setJa01Override(next);
    saveCompanionDrafts({
      ja01: next,
      ja02: ja02Draft,
      ja03: ja03Draft,
      checkedIds,
    });
  }

  function handleChangeJa02(next: Ja02SdsInput) {
    setJa02Override(next);
    saveCompanionDrafts({
      ja01: ja01Draft,
      ja02: next,
      ja03: ja03Draft,
      checkedIds,
    });
  }

  function handleChangeJa03(next: Ja03MetadataInput) {
    setJa03Override(next);
    saveCompanionDrafts({
      ja01: ja01Draft,
      ja02: ja02Draft,
      ja03: next,
      checkedIds,
    });
  }

  function handleToggleCheck(itemId: string) {
    const nextChecked = {
      ...checkedIds,
      [itemId]: !checkedIds[itemId],
    };
    setCheckedIdsOverride(nextChecked);
    saveCompanionDrafts({
      ja01: ja01Draft,
      ja02: ja02Draft,
      ja03: ja03Draft,
      checkedIds: nextChecked,
    });
  }

  return (
    <div className="ja-shell">
      <header className="ja-hero">
        <div className="ja-hero-copy">
          <span className="ja-kicker">IP-08 Pendamping Meja Kerja Luring</span>
          <h1 className="ja-title">Alat Bantu Kerja dan Portofolio Tier 3B</h1>
          <p className="ja-subtitle">
            Kit operasional tahan-mutasi (JA-01 s.d. JA-08), matriks audit mandiri 38
            indikator EPSS, dan pengemas karya nyata Tier 3B untuk {opdName}.
          </p>
        </div>
        <div className="ja-hero-meta">
          <span className="ja-status-pill is-lime">
            Versi Konten {CURRENT_JOB_AID_VERSION}
          </span>
          <span className="ja-status-pill is-sky">Siap Offline dan Cetak PDF</span>
          <span
            className={`ja-status-pill ${tier3aPassed ? "is-lime" : "is-yellow"}`}
          >
            Tier 3A: {tier3aPassed ? "Lulus" : "Belum Lulus"}
          </span>
        </div>
      </header>

      <nav className="ja-tabs ja-no-print" role="tablist" aria-label="Area Kerja Alat Bantu">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "matrix"}
          className="ja-tab-btn"
          onClick={() => setActiveTab("matrix")}
        >
          Matriks 38 Indikator EPSS (JA-07)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "builders"}
          className="ja-tab-btn"
          onClick={() => setActiveTab("builders")}
        >
          Pembuat Alat Bantu (JA-01 s.d. JA-08)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "tier3b"}
          className="ja-tab-btn"
          onClick={() => setActiveTab("tier3b")}
        >
          Pengemas Portofolio Tier 3B (20 JP)
        </button>
      </nav>

      {activeTab === "matrix" ? (
        <div className="ja-panel">
          <div className="ja-section-head">
            <h2 className="ja-section-title">
              Matriks Audit Mandiri 38 Indikator EPSS ({filteredIndicators.length} tampil)
            </h2>
            <button
              type="button"
              className="ja-btn-secondary ja-no-print"
              onClick={() => window.print()}
            >
              Cetak Matriks PDF
            </button>
          </div>

          <div className="ja-filter-grid ja-no-print">
            <div className="ja-field">
              <label className="ja-label" htmlFor="epss-search">
                Cari Kode, Nama Indikator, Eviden, atau Regulasi (Contoh: ROMANTIK)
              </label>
              <input
                id="epss-search"
                className="ja-input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ketik kata kunci, misal ROMANTIK, SDS, 1.1.1, DAMA..."
              />
            </div>
            <div className="ja-field">
              <label className="ja-label" htmlFor="epss-tier">
                Filter Peran (Role Tier)
              </label>
              <select
                id="epss-tier"
                className="ja-select"
                value={roleTier}
                onChange={(e) => setRoleTier(e.target.value as RoleTier | "all")}
              >
                <option value="all">Semua Role Tier</option>
                <option value="Tier 1">Tier 1 (Produsen Data OPD)</option>
                <option value="Tier 2">Tier 2 (Walidata Pendukung)</option>
                <option value="Tier 3">Tier 3 (Walidata Diskominfo)</option>
                <option value="Tier 4">Tier 4 (TPI / Tim QA)</option>
                <option value="Tier 5">Tier 5 (Pimpinan Daerah)</option>
              </select>
            </div>
            <div className="ja-field">
              <label className="ja-label" htmlFor="epss-sort">
                Urutkan Bobot IPS
              </label>
              <select
                id="epss-sort"
                className="ja-select"
                value={sortByWeight}
                onChange={(e) =>
                  setSortByWeight(e.target.value as "desc" | "asc" | "code")
                }
              >
                <option value="desc">Dampak IPS Tertinggi (7.00% D1 dulu)</option>
                <option value="asc">Dampak IPS Terendah</option>
                <option value="code">Kode Indikator (1.1.1 s.d. 5.3.3)</option>
              </select>
            </div>
          </div>

          <div className="ja-domain-chips ja-no-print" aria-label="Filter Domain EPSS">
            {(
              [
                ["all", "Semua Domain (38)"],
                [1, "D1: Prinsip SDI (4)"],
                [2, "D2: Kualitas Data (10)"],
                [3, "D3: Proses Bisnis (7)"],
                [4, "D4: Kelembagaan (10)"],
                [5, "D5: Statistik Nasional (7)"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={String(id)}
                type="button"
                className="ja-chip-btn"
                aria-pressed={domainId === id}
                onClick={() => setDomainId(id)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="ja-epss-list">
            {filteredIndicators.map((ind) => (
              <article key={ind.indicator_code} className="ja-card">
                <div className="ja-epss-head">
                  <div className="ja-tag-row">
                    <span className="ja-epss-code">{ind.indicator_code}</span>
                    <span className="ja-tag">{ind.scope}</span>
                  </div>
                  <span className="ja-epss-weight">
                    {ind.effectiveIpsWeight.toFixed(2)}% IPS
                  </span>
                </div>

                <h3 className="ja-epss-title">{ind.official_name_id}</h3>

                {ind.domain_id === 2 ? (
                  <div className="ja-annual-highlight">
                    Wajib Domain 2 Level 4: Reviu dan evaluasi berkala minimal 1
                    (satu) kali dalam setahun dengan berita acara, notulen, dan daftar
                    hadir.
                  </div>
                ) : null}

                <ul className="ja-rule-list">
                  <li>
                    <strong>Level 3 (Terdefinisi):</strong> {ind.l3_rule}
                  </li>
                  <li>
                    <strong>Level 4 (Terukur):</strong> {ind.l4_annual_rule}
                  </li>
                  <li>
                    <strong>Level 5 (Optimum):</strong> {ind.l5_update_rule}
                  </li>
                </ul>

                <div className="ja-tag-row">
                  {ind.required_eviden.map((ev) => (
                    <span key={ev} className="ja-tag">
                      Eviden: {ev}
                    </span>
                  ))}
                </div>

                <div className="ja-tag-row">
                  {ind.regulatory_refs.map((ref) => (
                    <span key={ref} className="ja-tag">
                      {ref}
                    </span>
                  ))}
                  {ind.linkedJobAids.map((ja) => (
                    <button
                      key={ja}
                      type="button"
                      className="ja-tag ja-no-print"
                      style={{ cursor: "pointer", background: "var(--accent-yellow)" }}
                      onClick={() => {
                        setSelectedJa(ja as JobAidId);
                        setActiveTab("builders");
                      }}
                    >
                      Buka {ja}
                    </button>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : null}

      {activeTab === "builders" ? (
        <JobAidBuilders
          selectedJa={selectedJa}
          onSelectJa={setSelectedJa}
          ja01Draft={ja01Draft}
          onChangeJa01={handleChangeJa01}
          ja02Draft={ja02Draft}
          onChangeJa02={handleChangeJa02}
          ja03Draft={ja03Draft}
          onChangeJa03={handleChangeJa03}
          checkedIds={checkedIds}
          onToggleCheck={handleToggleCheck}
          onJumpToMatrix={() => setActiveTab("matrix")}
        />
      ) : null}

      {activeTab === "tier3b" ? (
        <Tier3bPackager
          opdName={opdName}
          tier3aPassed={tier3aPassed}
          initialPortfolios={initialPortfolios}
          ja01Draft={ja01Draft}
          ja02Draft={ja02Draft}
          ja03Draft={ja03Draft}
        />
      ) : null}
    </div>
  );
}
