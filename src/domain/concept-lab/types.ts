import type { EpssDomainId } from "@/domain/curriculum/epss-domains";

export const LEARNING_LOOP_STAGES = [
  "trigger",
  "explore",
  "observe",
  "understand",
  "transfer",
] as const;

export type LearningLoopStage = (typeof LEARNING_LOOP_STAGES)[number];

export const INITIAL_LAB_ARCHETYPES = [
  "reveal",
  "compare",
  "manipulate",
  "diagnose",
] as const;

export type InitialLabArchetype = (typeof INITIAL_LAB_ARCHETYPES)[number];
export type StepArchetype = InitialLabArchetype | "formal";

export type MascotCharacter = "pandu" | "jojo" | "susi";

export type MascotMood =
  | "greeting"
  | "point"
  | "celebrate"
  | "guidance"
  | "calm"
  | "present";

export interface MascotCue {
  readonly character: MascotCharacter;
  readonly mood: MascotMood;
}

export interface ConceptualFeedback {
  readonly tone: "neutral" | "correct" | "hint";
  readonly title: string;
  readonly explanation: string;
  readonly mascotCharacter: MascotCharacter;
  readonly mascotMood: MascotMood;
}

export interface ConceptLabConceptMeta {
  readonly id: string;
  readonly slug: string;
  readonly domainId: EpssDomainId;
  readonly title: string;
  readonly summary: string;
  readonly estimatedMinutes: number;
}

export interface ConceptLabLearningObjective {
  readonly actionVerb: string;
  readonly statement: string;
  readonly opdContext: string;
}

export interface RevealLayer {
  readonly id: string;
  readonly label: string;
  readonly revealedValue: string;
  readonly impactExplanation: string;
  readonly isKeyInsight?: boolean;
}

export interface RevealStepPayload {
  readonly kind: "reveal";
  readonly archetype: "reveal";
  readonly headline: string;
  readonly prompt: string;
  readonly baseArtifact: {
    readonly title: string;
    readonly rawPreview: ReadonlyArray<{ readonly label: string; readonly value: string }>;
  };
  readonly layers: readonly RevealLayer[];
  readonly requiredRevealCount: number;
  readonly synthesisNote: string;
}

export interface CompareCaseRow {
  readonly label: string;
  readonly value: string;
  readonly highlight?: boolean;
}

export interface CompareCase {
  readonly id: string;
  readonly title: string;
  readonly caption: string;
  readonly rows: readonly CompareCaseRow[];
}

export interface ManipulateParameter {
  readonly id: string;
  readonly label: string;
  readonly offLabel: string;
  readonly onLabel: string;
  readonly effectLabel: string;
  readonly effectExplanation: string;
}

export interface CompareOption {
  readonly id: string;
  readonly label: string;
  readonly isCorrect: boolean;
  readonly conceptualFeedback: string;
  readonly consequenceSummary: string;
}

export interface CompareManipulateStepPayload {
  readonly kind: "compare_manipulate";
  readonly archetype: "compare" | "manipulate";
  readonly headline: string;
  readonly prompt: string;
  readonly cases: readonly CompareCase[];
  readonly parameters?: readonly ManipulateParameter[];
  readonly question: string;
  readonly options: readonly CompareOption[];
}

export interface DiagnoseItem {
  readonly id: string;
  readonly field: string;
  readonly value: string;
  readonly isDefect: boolean;
  readonly conceptualFeedback: string;
}

export interface DiagnoseStepPayload {
  readonly kind: "diagnose";
  readonly archetype: "diagnose";
  readonly headline: string;
  readonly prompt: string;
  readonly artifactTitle: string;
  readonly artifactSubtitle: string;
  readonly items: readonly DiagnoseItem[];
  readonly requiredDefectCount: number;
  readonly resolutionSummary: string;
}

export interface UnderstandStepPayload {
  readonly kind: "formal_concept";
  readonly headline: string;
  readonly term: string;
  readonly plainDefinition: string;
  readonly keyTakeaways: readonly [string, string, string] | readonly string[];
  readonly opdDocumentationAnchor: string;
}

export type ConceptLabStep =
  | ({
      readonly id: string;
      readonly stage: LearningLoopStage;
    } & RevealStepPayload)
  | ({
      readonly id: string;
      readonly stage: LearningLoopStage;
    } & CompareManipulateStepPayload)
  | ({
      readonly id: string;
      readonly stage: LearningLoopStage;
    } & DiagnoseStepPayload)
  | ({
      readonly id: string;
      readonly stage: LearningLoopStage;
      readonly archetype: "formal";
    } & UnderstandStepPayload);

export interface ConceptLabDefinition {
  readonly concept: ConceptLabConceptMeta;
  readonly learningObjective: ConceptLabLearningObjective;
  readonly primaryArchetype: InitialLabArchetype;
  readonly steps: readonly ConceptLabStep[];
}

export interface RevealStepState {
  readonly kind: "reveal";
  readonly revealedLayerIds: readonly string[];
  readonly isCompleted: boolean;
}

export interface CompareManipulateStepState {
  readonly kind: "compare_manipulate";
  readonly activeParameterIds: readonly string[];
  readonly toggledParameterIds: readonly string[];
  readonly selectedOptionId: string | null;
  readonly isCompleted: boolean;
}

export interface DiagnoseStepState {
  readonly kind: "diagnose";
  readonly foundDefectIds: readonly string[];
  readonly isCompleted: boolean;
}

export interface FormalConceptStepState {
  readonly kind: "formal_concept";
  readonly acknowledged: boolean;
  readonly isCompleted: boolean;
}

export type ConceptLabStepState =
  | RevealStepState
  | CompareManipulateStepState
  | DiagnoseStepState
  | FormalConceptStepState;

export interface ConceptLabSession {
  readonly labSlug: string;
  readonly conceptId: string;
  readonly status: "in_progress" | "completed";
  readonly currentStepIndex: number;
  readonly wrongAttempts: number;
  readonly score: number;
  readonly stepStates: Readonly<Record<string, ConceptLabStepState>>;
}

export type ConceptLabAction =
  | { readonly type: "reveal_layer"; readonly layerId: string }
  | { readonly type: "toggle_parameter"; readonly parameterId: string }
  | { readonly type: "select_compare_option"; readonly optionId: string }
  | { readonly type: "flag_item"; readonly itemId: string }
  | { readonly type: "acknowledge_concept" }
  | { readonly type: "advance_stage" }
  | { readonly type: "restart_lab" };

export interface LabTransitionResult {
  readonly session: ConceptLabSession;
  readonly changed: boolean;
  readonly feedback: ConceptualFeedback;
}

export interface ConceptLabSummary {
  readonly currentStage: LearningLoopStage;
  readonly stepIndex: number;
  readonly totalSteps: number;
  readonly progressPercent: number;
  readonly canAdvance: boolean;
  readonly isCompleted: boolean;
  readonly score: number;
  readonly mascotCue: MascotCue;
}
