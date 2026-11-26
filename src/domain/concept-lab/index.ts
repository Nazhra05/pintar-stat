export {
  INITIAL_LAB_ARCHETYPES,
  LEARNING_LOOP_STAGES,
  type CompareCase,
  type CompareCaseRow,
  type CompareManipulateStepPayload,
  type CompareManipulateStepState,
  type CompareOption,
  type ConceptLabAction,
  type ConceptLabConceptMeta,
  type ConceptLabDefinition,
  type ConceptLabLearningObjective,
  type ConceptLabSession,
  type ConceptLabStep,
  type ConceptLabStepState,
  type ConceptLabSummary,
  type ConceptualFeedback,
  type DiagnoseItem,
  type DiagnoseStepPayload,
  type DiagnoseStepState,
  type FormalConceptStepState,
  type InitialLabArchetype,
  type LabTransitionResult,
  type LearningLoopStage,
  type ManipulateParameter,
  type MascotCharacter,
  type MascotCue,
  type MascotMood,
  type RevealLayer,
  type RevealStepPayload,
  type RevealStepState,
  type StepArchetype,
  type UnderstandStepPayload,
} from "@/domain/concept-lab/types";

export {
  validateConceptLabDefinition,
  type ConceptLabValidationResult,
} from "@/domain/concept-lab/validation";

export {
  applyLabAction,
  computeLabScore,
  createConceptLabSession,
  getConceptLabSummary,
} from "@/domain/concept-lab/engine";

export {
  DOKUMENTASI_PILOT_LAB,
  METADATA_PILOT_LAB,
  PILOT_CONCEPT_LABS,
  getPilotLabBySlug,
} from "@/domain/concept-lab/pilot-labs";
