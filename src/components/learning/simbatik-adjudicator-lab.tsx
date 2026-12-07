"use client";

import { useState } from "react";
import { FtFpFrFeedbackCard } from "@/components/learning/ft-fp-fr-feedback";
import { GlossaryTermTrigger } from "@/components/learning/glossary-term";
import {
  EVIDEN_CLAIM_DOSSIERS,
  evaluateEvidenClaim,
  evaluateN2PortfolioSelection,
  evaluateTpbDefenseAnswer,
  N2_CANDIDATE_ACTIVITIES,
  TPB_DEFENSE_CARDS,
  type EpssMaturityLevel,
  type EvidenDossierId,
  type PemdaScoreBand,
} from "@/domain/learning/simbatik-adjudicator";
import "./learning-ui.css";

export interface SimbatikAdjudicatorLabProps {
  initialPart?: "n2" | "eviden" | "tpb";
  onSolved?: () => void;
  className?: string;
}

const LEVELS: readonly EpssMaturityLevel[] = [1, 2, 3, 4, 5];

const PART_LABELS: Record<"n2" | "eviden" | "tpb", string> = {
  n2: "Bagian 1: Kurasi 2 Kegiatan N-2",
  eviden: "Bagian 2: Audit Klaim Eviden (Gate A/B/C)",
  tpb: "Bagian 3: Kartu Interviu TPB",
};

export function SimbatikAdjudicatorLab({
  initialPart = "n2",
  onSolved,
  className,
}: SimbatikAdjudicatorLabProps) {
  const [activePart, setActivePart] = useState<"n2" | "eviden" | "tpb">(initialPart);

  // Part 1: N-2 Portfolio Curation state
  const [scoreBand, setScoreBand] = useState<PemdaScoreBand>("lt_2_6");
  const [selectedN2Ids, setSelectedN2Ids] = useState<string[]>([]);
  const [n2Evaluated, setN2Evaluated] = useState(false);

  // Part 2: Eviden Judge state
  const [activeDossierId, setActiveDossierId] =
    useState<EvidenDossierId>("CLAIM-2-2-1");
  const [gateA, setGateA] = useState(false);
  const [gateB, setGateB] = useState(false);
  const [gateC, setGateC] = useState(false);
  const [guessedLevel, setGuessedLevel] = useState<EpssMaturityLevel>(
    EVIDEN_CLAIM_DOSSIERS[0].pemdaSelfClaimLevel,
  );
  const [evidenChecked, setEvidenChecked] = useState(false);

  // Part 3: TPB Interview Prep Cards state
  const [selectedCardOptions, setSelectedCardOptions] = useState<Record<string, string>>(
    {},
  );
  const [checkedCards, setCheckedCards] = useState<Record<string, boolean>>({});
  const [extraPartSolved, setExtraPartSolved] = useState<"n2" | "eviden" | "tpb" | null>(
    null,
  );

  const n2Result = evaluateN2PortfolioSelection(selectedN2Ids, scoreBand);
  const activeDossier =
    EVIDEN_CLAIM_DOSSIERS.find((item) => item.dossierId === activeDossierId) ??
    EVIDEN_CLAIM_DOSSIERS[0];
  const evidenResult = evaluateEvidenClaim(activeDossier.dossierId, guessedLevel, {
    gateA,
    gateB,
    gateC,
  });

  function toggleN2Candidate(id: string) {
    setN2Evaluated(false);
    setExtraPartSolved(null);
    setSelectedN2Ids((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  function handleSelectDossier(dossierId: EvidenDossierId) {
    const nextDossier =
      EVIDEN_CLAIM_DOSSIERS.find((item) => item.dossierId === dossierId) ??
      EVIDEN_CLAIM_DOSSIERS[0];
    setActiveDossierId(dossierId);
    setEvidenChecked(false);
    setExtraPartSolved(null);
    setGateA(false);
    setGateB(false);
    setGateC(false);
    setGuessedLevel(nextDossier.pemdaSelfClaimLevel);
  }

  return (
    <div className={`lui-ip04-shell${className ? ` ${className}` : ""}`}>
      <div
        className="lui-ip04-tabs"
        role="tablist"
        aria-label="Simulator Adjudikasi SIMBATIK dan Persiapan TPB (IP-07)"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activePart === "n2"}
          className={`lui-ip04-tab${activePart === "n2" ? " is-active" : ""}`}
          onClick={() => {
            setActivePart("n2");
            setExtraPartSolved(null);
          }}
        >
          Bagian 1: Kurasi 2 Kegiatan N-2
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activePart === "eviden"}
          className={`lui-ip04-tab${activePart === "eviden" ? " is-active" : ""}`}
          onClick={() => {
            setActivePart("eviden");
            setExtraPartSolved(null);
          }}
        >
          Bagian 2: Audit Klaim Eviden (Gate A/B/C)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activePart === "tpb"}
          className={`lui-ip04-tab${activePart === "tpb" ? " is-active" : ""}`}
          onClick={() => {
            setActivePart("tpb");
            setExtraPartSolved(null);
          }}
        >
          Bagian 3: Kartu Interviu TPB
        </button>
      </div>

      {activePart === "n2" ? (
        <section className="lui-sim-card" aria-label="Kurasi 2 Kegiatan N-2 PerBPS 3/2022">
          <div className="lui-sim-head">
            <div className="lui-sim-title-wrap">
              <span className="lui-sim-kicker lui-sim-kicker--yellow">
                IP-07 Bagian 1 (PerBPS 3/2022)
              </span>
              <h3 className="lui-sim-title">
                Kurasi Portofolio 2 Kegiatan Statistik N-2{" "}
                <GlossaryTermTrigger termId="GLOSS-07" term="Walidata" />
              </h3>
            </div>
            <span className="lui-sim-mode-pill is-kompromin">
              Dipilih: {selectedN2Ids.length} dari 2 kegiatan
            </span>
          </div>

          <div className="lui-toggle-row">
            <div className="lui-toggle-copy">
              <strong>Rentang Skor IPS Pemda Tahun Lalu:</strong>
              <span>{n2Result.continuityNote}</span>
            </div>
            <div className="lui-bool-group" role="group" aria-label="Rentang skor IPS Pemda">
              <button
                type="button"
                className={`lui-bool-btn${scoreBand === "lt_2_6" ? " is-selected" : ""}`}
                aria-pressed={scoreBand === "lt_2_6"}
                onClick={() => {
                  setScoreBand("lt_2_6");
                  setN2Evaluated(false);
                }}
              >
                IPS &lt; 2,60 (Kurang/Cukup)
              </button>
              <button
                type="button"
                className={`lui-bool-btn${scoreBand === "gte_2_6" ? " is-selected" : ""}`}
                aria-pressed={scoreBand === "gte_2_6"}
                onClick={() => {
                  setScoreBand("gte_2_6");
                  setN2Evaluated(false);
                }}
              >
                IPS &gt;= 2,60 (Baik/Unggul)
              </button>
            </div>
          </div>

          <div className="lui-toggle-grid">
            {N2_CANDIDATE_ACTIVITIES.map((candidate) => {
              const isSelected = selectedN2Ids.includes(candidate.id);
              return (
                <div key={candidate.id} className="lui-toggle-row">
                  <div className="lui-toggle-copy">
                    <strong>
                      [{candidate.yearWindow.toUpperCase()}] {candidate.title} ({candidate.opdName})
                    </strong>
                    <span>
                      Jalur: {candidate.workflowType} | Status:{" "}
                      {candidate.executionStatus === "completed"
                        ? "Selesai 100% sampai diseminasi"
                        : "Masih berjalan tahun t (belum tuntas)"}{" "}
                      | {candidate.evidenceSummary}
                    </span>
                  </div>
                  <button
                    type="button"
                    className={`lui-bool-btn${isSelected ? " is-selected" : ""}`}
                    aria-pressed={isSelected}
                    onClick={() => toggleN2Candidate(candidate.id)}
                  >
                    {isSelected ? "Terpilih" : "Pilih Kegiatan"}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="lui-quick-actions">
            <button
              type="button"
              className="lui-primary-btn"
              onClick={() => {
                setN2Evaluated(true);
                if (n2Result.isCompliant) {
                  if (initialPart === "n2") {
                    onSolved?.();
                  } else {
                    setExtraPartSolved("n2");
                  }
                } else {
                  setExtraPartSolved(null);
                }
              }}
            >
              Uji Kelayakan Portofolio N-2
            </button>
          </div>

          {n2Evaluated ? (
            <FtFpFrFeedbackCard payload={n2Result.feedback} jobAidCode="JA-07" />
          ) : null}

          {extraPartSolved === "n2" && initialPart !== "n2" ? (
            <p className="lui-status-msg" role="status">
              Bagian ini berhasil diselesaikan sebagai latihan tambahan. Untuk menyelesaikan unit ini, buka dan selesaikan {PART_LABELS[initialPart]}.
            </p>
          ) : null}
        </section>
      ) : activePart === "eviden" ? (
        <section
          className="lui-sim-card"
          aria-label="Audit Klaim Eviden SIMBATIK Gate A B C"
        >
          <div className="lui-sim-head">
            <div className="lui-sim-title-wrap">
              <span className="lui-sim-kicker lui-sim-kicker--magenta">
                IP-07 Bagian 2 (Anti-Downgrade M-13)
              </span>
              <h3 className="lui-sim-title">
                Audit Klaim Mandiri SIMBATIK vs Verifikasi TPB (
                <GlossaryTermTrigger termId="GLOSS-14" term="ROMANTIK" />)
              </h3>
            </div>
            <span className="lui-lamp-pill is-yellow">
              Klaim Awal Pemda: {activeDossier.indicatorCode} Level{" "}
              {activeDossier.pemdaSelfClaimLevel}
            </span>
          </div>

          <div className="lui-preset-row" role="tablist" aria-label="Pilih berkas klaim TPI">
            {EVIDEN_CLAIM_DOSSIERS.map((dossier) => (
              <button
                key={dossier.dossierId}
                type="button"
                role="tab"
                aria-selected={activeDossier.dossierId === dossier.dossierId}
                className={`lui-ip04-tab${
                  activeDossier.dossierId === dossier.dossierId ? " is-active" : ""
                }`}
                onClick={() => handleSelectDossier(dossier.dossierId)}
              >
                {dossier.indicatorCode} (Klaim Level {dossier.pemdaSelfClaimLevel})
              </button>
            ))}
          </div>

          <div className="lui-sim-subbox">
            <span className="lui-verdict-code">
              {activeDossier.indicatorCode}: {activeDossier.indicatorTitle}
            </span>
            <p className="lui-verdict-text">{activeDossier.scenarioContext}</p>
          </div>

          <div className="lui-stub-grid">
            {activeDossier.mockStubs.map((stub) => (
              <div key={stub.fileName} className="lui-sim-subbox">
                <span className="lui-verdict-code">{stub.gateTarget}</span>
                <p className="lui-verdict-status">{stub.fileName}</p>
                <p className="lui-verdict-text">{stub.summary}</p>
              </div>
            ))}
          </div>

          <div className="lui-toggle-grid">
            <div className="lui-toggle-row">
              <div className="lui-toggle-copy">
                <strong>Gate A (Lantai Aturan Level 3)</strong>
                <span>{activeDossier.gateACheckPrompt}</span>
              </div>
              <div className="lui-bool-group">
                <button
                  type="button"
                  className={`lui-bool-btn${gateA ? " is-selected" : ""}`}
                  aria-pressed={gateA}
                  onClick={() => {
                    setGateA(true);
                    setEvidenChecked(false);
                  }}
                >
                  Lulus
                </button>
                <button
                  type="button"
                  className={`lui-bool-btn${!gateA ? " is-selected" : ""}`}
                  aria-pressed={!gateA}
                  onClick={() => {
                    setGateA(false);
                    setEvidenChecked(false);
                  }}
                >
                  Gagal
                </button>
              </div>
            </div>

            <div className="lui-toggle-row">
              <div className="lui-toggle-copy">
                <strong>Gate B (Implementasi Nyata)</strong>
                <span>{activeDossier.gateBCheckPrompt}</span>
              </div>
              <div className="lui-bool-group">
                <button
                  type="button"
                  className={`lui-bool-btn${gateB ? " is-selected" : ""}`}
                  aria-pressed={gateB}
                  onClick={() => {
                    setGateB(true);
                    setEvidenChecked(false);
                  }}
                >
                  Lulus
                </button>
                <button
                  type="button"
                  className={`lui-bool-btn${!gateB ? " is-selected" : ""}`}
                  aria-pressed={!gateB}
                  onClick={() => {
                    setGateB(false);
                    setEvidenChecked(false);
                  }}
                >
                  Gagal
                </button>
              </div>
            </div>

            <div className="lui-toggle-row">
              <div className="lui-toggle-copy">
                <strong>Gate C (Reviu Tahunan Level 4 &amp; Pemutakhiran Level 5)</strong>
                <span>{activeDossier.gateCCheckPrompt}</span>
              </div>
              <div className="lui-bool-group">
                <button
                  type="button"
                  className={`lui-bool-btn${gateC ? " is-selected" : ""}`}
                  aria-pressed={gateC}
                  onClick={() => {
                    setGateC(true);
                    setEvidenChecked(false);
                  }}
                >
                  Lulus
                </button>
                <button
                  type="button"
                  className={`lui-bool-btn${!gateC ? " is-selected" : ""}`}
                  aria-pressed={!gateC}
                  onClick={() => {
                    setGateC(false);
                    setEvidenChecked(false);
                  }}
                >
                  Gagal
                </button>
              </div>
            </div>
          </div>

          <div className="lui-toggle-row">
            <div className="lui-toggle-copy">
              <strong>Prediksi Skor Realistis TPB (Level 1 sampai Level 5)</strong>
              <span>Pilih tingkat kematangan yang sah dipertahankan saat wawancara TPB.</span>
            </div>
            <div className="lui-bool-group" role="group" aria-label="Pilih Level EPSS 1 sampai 5">
              {LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  className={`lui-bool-btn${guessedLevel === lvl ? " is-selected" : ""}`}
                  aria-pressed={guessedLevel === lvl}
                  onClick={() => {
                    setGuessedLevel(lvl);
                    setEvidenChecked(false);
                  }}
                >
                  Level {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="lui-quick-actions">
            <button
              type="button"
              className="lui-primary-btn"
              onClick={() => {
                setEvidenChecked(true);
                if (evidenResult.isAccurateAssessment) {
                  if (initialPart === "eviden") {
                    onSolved?.();
                  } else {
                    setExtraPartSolved("eviden");
                  }
                } else {
                  setExtraPartSolved(null);
                }
              }}
            >
              Adjudikasi Skor TPB
            </button>
          </div>

          {evidenChecked ? (
            <FtFpFrFeedbackCard payload={evidenResult.feedback} jobAidCode="JA-07" />
          ) : null}

          {extraPartSolved === "eviden" && initialPart !== "eviden" ? (
            <p className="lui-status-msg" role="status">
              Bagian ini berhasil diselesaikan sebagai latihan tambahan. Untuk menyelesaikan unit ini, buka dan selesaikan {PART_LABELS[initialPart]}.
            </p>
          ) : null}
        </section>
      ) : (
        <section
          className="lui-sim-card"
          aria-label="Kartu Persiapan Interviu TPB"
        >
          <div className="lui-sim-head">
            <div className="lui-sim-title-wrap">
              <span className="lui-sim-kicker lui-sim-kicker--lime">
                IP-07 Bagian 3 (Interviu TPB)
              </span>
              <h3 className="lui-sim-title">
                Kartu Pertahanan Juru Bicara TPI &amp; Walidata
              </h3>
            </div>
            <span className="lui-sim-mode-pill is-survey">
              {TPB_DEFENSE_CARDS.length} Skenario Panel TPB
            </span>
          </div>

          <div className="lui-toggle-grid">
            {TPB_DEFENSE_CARDS.map((card) => {
              const selectedOpt = selectedCardOptions[card.cardId] ?? "";
              const isChecked = Boolean(checkedCards[card.cardId]);
              const evalRes = evaluateTpbDefenseAnswer(card.cardId, selectedOpt);
              return (
                <div key={card.cardId} className="lui-sim-subbox">
                  <span className="lui-verdict-code">{card.epssFocus}</span>
                  <p className="lui-quick-question">{card.panelQuestion}</p>
                  <p className="lui-sim-note">
                    <strong>Jebakan klaim lemah:</strong> {card.weakClaimTrap}
                  </p>

                  <div className="lui-quick-options" role="radiogroup" aria-label={card.epssFocus}>
                    {card.options.map((opt) => {
                      const isSelected = selectedOpt === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          className={`lui-quick-option${isSelected ? " is-selected" : ""}`}
                          onClick={() => {
                            setSelectedCardOptions((prev) => ({
                              ...prev,
                              [card.cardId]: opt.id,
                            }));
                            setCheckedCards((prev) => ({
                              ...prev,
                              [card.cardId]: false,
                            }));
                          }}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="lui-quick-actions">
                    <button
                      type="button"
                      className="lui-primary-btn"
                      disabled={!selectedOpt}
                      onClick={() => {
                        const nextChecked = {
                          ...checkedCards,
                          [card.cardId]: true,
                        };
                        setCheckedCards(nextChecked);
                        const allStrong = TPB_DEFENSE_CARDS.every((item) => {
                          if (!nextChecked[item.cardId]) return false;
                          const chosen = selectedCardOptions[item.cardId] ?? "";
                          return evaluateTpbDefenseAnswer(item.cardId, chosen)
                            .isStrongDefense;
                        });
                        if (allStrong) {
                          if (initialPart === "tpb") {
                            onSolved?.();
                          } else {
                            setExtraPartSolved("tpb");
                          }
                        } else {
                          setExtraPartSolved(null);
                        }
                      }}
                    >
                      Uji Argumen Panel TPB
                    </button>
                  </div>

                  {isChecked && selectedOpt ? (
                    <FtFpFrFeedbackCard payload={evalRes.feedback} jobAidCode="JA-07" />
                  ) : null}
                </div>
              );
            })}
          </div>

          {extraPartSolved === "tpb" && initialPart !== "tpb" ? (
            <p className="lui-status-msg" role="status">
              Bagian ini berhasil diselesaikan sebagai latihan tambahan. Untuk menyelesaikan unit ini, buka dan selesaikan {PART_LABELS[initialPart]}.
            </p>
          ) : null}
        </section>
      )}
    </div>
  );
}
