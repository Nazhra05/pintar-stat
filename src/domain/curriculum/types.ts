export type RoleTier =
  | "Tier 1"
  | "Tier 2"
  | "Tier 3"
  | "Tier 4"
  | "Tier 5";

export type SDIStageTag =
  | "Stage 1"
  | "Stage 2"
  | "Stage 3"
  | "Stage 4"
  | "Survey Branch"
  | "Governance";

export type GsbpmRailMode = "quality" | "metadata" | "both";

export type PathwayMode =
  | "Kompromin-Default"
  | "Survey-Branch"
  | "Bypass-Target";

export type ModuleId =
  | "MOD-00"
  | "MOD-01"
  | "MOD-02"
  | "MOD-03"
  | "MOD-04"
  | "MOD-05"
  | "MOD-06";

export type EPSSScope = "Activity A" | "Institutional I*";

export interface LearningModule {
  module_id: ModuleId;
  title_id: string;
  est_jp: number;
  sdi_stage_tag: SDIStageTag;
  applicable_tiers: readonly RoleTier[];
  pathway_mode: PathwayMode;
  content_version: string;
}

export interface LearningObjective {
  lo_id: string;
  module_id: ModuleId | "JA-08";
  competency_statement_id: string;
  mapped_epss_codes: readonly string[];
  mapped_misconceptions: readonly string[];
  linked_job_aids: readonly string[];
}

export interface EPSSIndicatorRef {
  indicator_code: string;
  domain_id: 1 | 2 | 3 | 4 | 5;
  domain_weight: number;
  aspect_weight: number;
  official_name_id: string;
  scope: EPSSScope;
  l3_rule: string;
  l4_annual_rule: string;
  l5_update_rule: string;
  required_eviden: readonly string[];
  regulatory_refs: readonly string[];
}

export interface MisconceptionRef {
  misconception_id: string;
  misconception_claim_id: string;
  authoritative_correction_id: string;
}

export interface GlossaryTerm {
  term_id: string;
  term: string;
  plain_gloss_id: string;
  regulatory_source: string;
}

export interface FeedbackPayload {
  correctness_state: "correct" | "incorrect" | "partial";
  task_correction_ft: string;
  process_guidance_fp: string;
  self_regulation_fr: string;
  validator_flag: "NO_FS_PRAISE";
}

export interface ValidationResult {
  ok: boolean;
  errors: string[];
}
