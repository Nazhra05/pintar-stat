"use client";

import Image from "next/image";
import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { SavedWorkplacePortfolioSummary } from "@/app/alat-bantu/actions";
import { JobAidBuilders } from "@/components/job-aids/job-aid-builders";
import { Tier3bPackager } from "@/components/job-aids/tier-3b-packager";
import {
  getJobAidDisplay,
  ROLE_TIER_DISPLAY_MAP,
} from "@/domain/curriculum/display-copy";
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
import "@/components/job-aids/job-aids.css";

export interface JobAidCompanionProps {
  opdName: string;
  tier3aPassed: boolean;
  initialPortfolios: readonly SavedWorkplacePortfolioSummary[];
  initialRoleTier?: number | null;
  initialTool?: JobAidId | "portfolio";
}

type CompanionTab = "tools" | "matrix";
type WorkspaceSelection = JobAidId | "portfolio";

const COMPANION_DRAFT_KEY = "b07-companion";
const EMPTY_CHECKED_IDS: Record<string, boolean> = {};
const emptySubscribe = () => () => {};

type CompanionDraftBundle = {
  ja01: Ja01MutasiInput;
  ja02: Ja02SdsInput;
  ja03: Ja03MetadataInput;
  checkedIds: Record<string, boolean>;
};

interface QuickWorkCardSpec {
  id: string;
  pill: string;
  accent: "lime" | "yellow" | "sky" | "magenta";
  title: string;
  description: string;
  actionLabel: string;
  target: WorkspaceSelection;
  matches: readonly WorkspaceSelection[];
}

const QUICK_WORK_CARDS: readonly QuickWorkCardSpec[] = [
  {
    id: "mutasi",
    pill: "SERAH TERIMA",
    accent: "lime",
    title: "Serah Terima Mutasi",
    description:
      "Simpan tautan folder bersama, kontak Walidata, dan catatan rutin agar pekerjaan aman saat mutasi.",
    actionLabel: "Buka Kartu 10 Menit",
    target: "JA-01",
    matches: ["JA-01"],
  },
  {
    id: "standar-metadata",
    pill: "STANDAR & METADATA",
    accent: "yellow",
    title: "Definisi & Metadata",
    description:
      "Susun 5 komponen Standar Data siap ekspor CSV atau lengkapi Lembar Kerja 3 Jenis Metadata.",
    actionLabel: "Buka Formulir",
    target: "JA-02",
    matches: ["JA-02", "JA-03"],
  },
  {
    id: "tabel-privasi",
    pill: "TABEL & PRIVASI",
    accent: "sky",
    title: "Cek Tabel & Privasi",
    description:
      "Periksa kerapian tabel tanpa gabungan sel, gerbang kendali mutu, dan keamanan data warga bebas NIK.",
    actionLabel: "Buka Daftar Cek",
    target: "JA-04",
    matches: ["JA-04", "JA-05", "JA-06", "JA-08"],
  },
  {
    id: "portofolio",
    pill: "PORTOFOLIO 20 JP",
    accent: "magenta",
    title: "Kumpulkan Karya 20 JP",
    description:
      "Nilai kelayakan dokumen OPD Anda, pindai privasi NIK, dan kemas berkas bukti untuk Klinik Data.",
    actionLabel: "Buka Pengemas 20 JP",
    target: "portfolio",
    matches: ["portfolio"],
  },
];

const PRINTABLE_CHECKLIST_IDS: readonly JobAidId[] = [
  "JA-04",
  "JA-05",
  "JA-06",
  "JA-08",
];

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
    lateUnits: "Belum ada unit terlambat (Pantau kelengkapan laporan unit)",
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
      rancanganPengolahan: "Pemeriksaan kelengkapan unit, kode referensi seragam, dan kendali mutu",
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
  initialRoleTier,
  initialTool,
}: JobAidCompanionProps) {
  const [activeTab, setActiveTab] = useState<CompanionTab>(
    initialTool === "JA-07" ? "matrix" : "tools",
  );
  const [workspaceSelection, setWorkspaceSelection] =
    useState<WorkspaceSelection>(initialTool ?? "JA-01");
  const workspaceRef = useRef<HTMLDivElement>(null);
  const quickCardsRef = useRef<HTMLDivElement>(null);

  // EPSS Matrix filters
  const [query, setQuery] = useState("");
  const [domainId, setDomainId] = useState<1 | 2 | 3 | 4 | 5 | "all">("all");
  const [roleTier, setRoleTier] = useState<RoleTier | "all">("all");
  const [sortByWeight, setSortByWeight] = useState<"desc" | "asc" | "code">("desc");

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

  function selectWorkspace(next: WorkspaceSelection, shouldScroll = false) {
    setWorkspaceSelection(next);
    setActiveTab("tools");
    if (shouldScroll) {
      requestAnimationFrame(() => {
        workspaceRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }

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
      <header className="ps-stage ja-hero">
        <div className="ja-hero-copy">
          <div className="ja-hero-pills">
            <span className="ps-pill ps-pill--orange">SIAP CETAK &amp; OFFLINE</span>
            <span className="ps-pill ps-pill--soft">{opdName}</span>
            <span className={`ps-pill ${tier3aPassed ? "ps-pill--lime" : "ps-pill--yellow"}`}>
              Ujian Audit Kasus: {tier3aPassed ? "Lulus" : "Belum Lulus"}
            </span>
          </div>
          <h1 className="ja-title">ALAT KERJA HARIAN OPD</h1>
          <p className="ja-subtitle">
            Formulir siap isi, daftar cek meja kerja, dan pengemas dokumen 20 JP yang dapat
            diunduh ke CSV, PDF, atau Markdown.
          </p>
        </div>

        <div className="ja-susi-pod ja-no-print" aria-hidden="true">
          <Image
            src="/karakter/susi-buku.webp"
            alt=""
            width={116}
            height={145}
            className="ja-susi-img"
            unoptimized
          />
        </div>
      </header>

      <nav
        className="ja-tabs-wrap ja-no-print"
        aria-label="Pilihan ruang alat kerja"
      >
        <div className="ps-seg-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "tools"}
            className="ps-seg-tab"
            onClick={() => setActiveTab("tools")}
          >
            Alat Kerja &amp; Formulir
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "matrix"}
            className="ps-seg-tab"
            onClick={() => setActiveTab("matrix")}
          >
            Referensi 38 Indikator EPSS
          </button>
        </div>
      </nav>

      {activeTab === "tools" ? (
        <div className="ja-tools-flow">
          {/* 4 Quick Work Cards */}
          <section
            ref={quickCardsRef}
            className="ja-quick-section ja-no-print"
            aria-label="Empat alat kerja cepat"
          >
            <div className="ja-quick-grid">
              {QUICK_WORK_CARDS.map((card) => {
                const isSelected = card.matches.includes(workspaceSelection);
                return (
                  <button
                    key={card.id}
                    type="button"
                    className={`ps-step-card ja-quick-card${isSelected ? " is-active" : ""}`}
                    aria-pressed={isSelected}
                    onClick={() => selectWorkspace(card.target, true)}
                  >
                    <div className="ja-quick-card-top">
                      <span className={`ps-pill ps-pill--${card.accent}`}>
                        {card.pill}
                      </span>
                      {isSelected ? (
                        <span className="ps-pill ps-pill--dark">AKTIF</span>
                      ) : null}
                    </div>
                    <h2 className="ja-quick-card-title">{card.title}</h2>
                    <p className="ja-quick-card-desc">{card.description}</p>
                    <span className="ja-quick-card-cta">
                      {card.actionLabel} <span aria-hidden="true">↗</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 4 Compact Printable Checklists Row */}
          <section
            className="ps-stage ja-checklists-stage ja-no-print"
            aria-label="Daftar cek siap cetak"
          >
            <div className="ja-section-head">
              <div>
                <h2 className="ja-sub-heading">Daftar Cek Siap Cetak</h2>
                <p className="ja-subtitle">
                  Pilih panduan ringkas untuk memeriksa tabel, mutu, privasi warga, atau ringkasan pimpinan.
                </p>
              </div>
            </div>

            <div className="ja-checklist-cards">
              {PRINTABLE_CHECKLIST_IDS.map((jaId) => {
                const copy = getJobAidDisplay(jaId);
                const isSelected = workspaceSelection === jaId;
                return (
                  <button
                    key={jaId}
                    type="button"
                    className={`ja-mini-card${isSelected ? " is-active" : ""}`}
                    aria-pressed={isSelected}
                    onClick={() => selectWorkspace(jaId, true)}
                  >
                    <span className={`ps-pill ps-pill--${copy.accent}`}>
                      {copy.pillLabel}
                    </span>
                    <strong className="ja-mini-card-title">{copy.title}</strong>
                    <span className="ja-mini-card-desc">{copy.summary}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Active Workspace Panel */}
          <div ref={workspaceRef} className="ja-workspace-anchor">
            <div className="ja-mobile-back-row ja-no-print">
              <button
                type="button"
                className="ps-btn ps-btn--secondary ps-btn--sm"
                onClick={() =>
                  quickCardsRef.current?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  })
                }
              >
                ← Pilih Alat Kerja Lain
              </button>
            </div>

            {workspaceSelection === "portfolio" ? (
              <Tier3bPackager
                opdName={opdName}
                tier3aPassed={tier3aPassed}
                initialPortfolios={initialPortfolios}
                initialRoleTier={initialRoleTier}
                ja01Draft={ja01Draft}
                ja02Draft={ja02Draft}
                ja03Draft={ja03Draft}
              />
            ) : (
              <JobAidBuilders
                selectedJa={workspaceSelection}
                onSelectJa={(jaId) => setWorkspaceSelection(jaId)}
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
            )}
          </div>
        </div>
      ) : null}

      {activeTab === "matrix" ? (
        <div className="ps-stage ja-panel">
          <div className="ja-section-head">
            <div>
              <h2 className="ja-section-title">
                Referensi 38 Indikator EPSS ({filteredIndicators.length} tampil)
              </h2>
              <p className="ja-subtitle">
                Direktori pencarian indikator penilaian EPSS, syarat bukti dukung, dan bobot IPS untuk pemeriksaan tim dan auditor.
              </p>
            </div>
            <button
              type="button"
              className="ps-btn ps-btn--secondary ps-btn--sm ja-no-print"
              onClick={() => window.print()}
            >
              Cetak Daftar PDF
            </button>
          </div>

          <div className="ja-filter-grid ja-no-print">
            <div className="ja-field">
              <label className="ja-label" htmlFor="epss-search">
                Cari nama indikator, bukti dukung, atau aturan
              </label>
              <input
                id="epss-search"
                className="ja-input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ketik kata kunci, misal ROMANTIK, Standar Data, Metadata, 1.1.1..."
              />
            </div>
            <div className="ja-field">
              <label className="ja-label" htmlFor="epss-tier">
                Filter Peran Kerja
              </label>
              <select
                id="epss-tier"
                className="ja-select"
                value={roleTier}
                onChange={(e) => setRoleTier(e.target.value as RoleTier | "all")}
              >
                <option value="all">Semua Peran</option>
                <option value="Tier 1">{ROLE_TIER_DISPLAY_MAP[1].label}</option>
                <option value="Tier 2">{ROLE_TIER_DISPLAY_MAP[2].label}</option>
                <option value="Tier 3">{ROLE_TIER_DISPLAY_MAP[3].label}</option>
                <option value="Tier 4">{ROLE_TIER_DISPLAY_MAP[4].label}</option>
                <option value="Tier 5">{ROLE_TIER_DISPLAY_MAP[5].label}</option>
              </select>
            </div>
            <div className="ja-field">
              <label className="ja-label" htmlFor="epss-sort">
                Urutkan Daftar
              </label>
              <select
                id="epss-sort"
                className="ja-select"
                value={sortByWeight}
                onChange={(e) =>
                  setSortByWeight(e.target.value as "desc" | "asc" | "code")
                }
              >
                <option value="desc">Dampak IPS Tertinggi dulu</option>
                <option value="asc">Dampak IPS Terendah dulu</option>
                <option value="code">Urutan Kode Indikator</option>
              </select>
            </div>
          </div>

          <div className="ja-domain-chips ja-no-print" aria-label="Filter Domain EPSS">
            {(
              [
                ["all", "Semua (38)"],
                [1, "Prinsip SDI (4)"],
                [2, "Kualitas Data (10)"],
                [3, "Proses Bisnis (7)"],
                [4, "Kelembagaan (10)"],
                [5, "Statistik Nasional (7)"],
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
                    Pengingat Domain 2 Level 4: Reviu dan evaluasi berkala minimal 1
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
                      Bukti: {ev}
                    </span>
                  ))}
                </div>

                <div className="ja-tag-row">
                  {ind.regulatory_refs.map((ref) => (
                    <span key={ref} className="ja-tag">
                      {ref}
                    </span>
                  ))}
                </div>

                {ind.linkedJobAids.some((ja) => ja !== "JA-07") ? (
                  <div className="ja-tag-row ja-no-print">
                    {ind.linkedJobAids
                      .filter((ja) => ja !== "JA-07")
                      .map((ja) => {
                        const jaCopy = getJobAidDisplay(ja as JobAidId);
                        return (
                          <button
                            key={ja}
                            type="button"
                            className="ps-btn ps-btn--secondary ps-btn--sm"
                            onClick={() => selectWorkspace(ja as JobAidId, true)}
                          >
                            Buka Alat Kerja: {jaCopy.shortTitle}
                          </button>
                        );
                      })}
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
