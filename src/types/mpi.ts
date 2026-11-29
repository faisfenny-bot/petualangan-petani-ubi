export type ScreenMode = 'opening' | 'hub' | 'mission' | 'evaluation';

export type MissionId = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type AnatomyPartId = 'daun' | 'batang' | 'akar' | 'umbi';

export type GardenCareVisualState =
  | 'dry'
  | 'weedy'
  | 'waterlogged'
  | 'pest'
  | 'healthy'
  | 'harvestReady'
  | 'harvested';

export type PlantingMethodFocus = 'both' | 'lahan' | 'karung';

export interface LearningObjective {
  id: string;
  code: string;
  title: string;
  description: string;
  missionIds: MissionId[];
}

export interface MissionDefinition {
  id: MissionId;
  shortTitle: string;
  title: string;
  locationName: string;
  objectiveCodes: string[];
  introNarration: string;
  corePoints: {
    heading: string;
    detail: string;
  }[];
  explorationPrompt: string;
  challengeTitle: string;
  badgeId: string;
  badgeName: string;
  maxPoints: number;
}

export interface AnatomyPartInfo {
  id: AnatomyPartId;
  name: string;
  characteristic: string;
  functionText: string;
  cultivationTip: string;
  colorHex: string;
}

export interface VarietySpecimen {
  id: string;
  name: string;
  fleshColor: string;
  highlight: string;
  benefit: string;
}

export interface CultivationStageItem {
  id: string;
  order: number;
  title: string;
  summary: string;
}

export interface SeedlingCandidate {
  id: string;
  label: string;
  lengthCm: string;
  nodes: string;
  condition: string;
  isOptimal: boolean;
  feedbackCorrect: string;
  feedbackWrong: string;
}

export interface SackStepItem {
  id: string;
  order: number;
  title: string;
  detail: string;
}

export interface ComparisonStatement {
  id: string;
  text: string;
  target: 'lahan' | 'karung';
  explanation: string;
}

export interface CareScenario {
  id: string;
  title: string;
  visualState: GardenCareVisualState;
  problemSummary: string;
  symptomClue: string;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
    resultingState: GardenCareVisualState;
    feedback: string;
  }[];
}

export interface SummativeQuestion {
  id: string;
  type: 'mcq' | 'tf' | 'order';
  objectiveCode: string;
  topicLabel: string;
  prompt: string;
  options?: string[];
  correctIndex?: number;
  tfAnswer?: boolean;
  orderItems?: string[];
  correctOrder?: string[];
  explanationCorrect: string;
  explanationHint: string;
}

export interface ReflectionData {
  responsibility: string;
  independence: string;
  ecoCare: string;
  teamwork: string;
  favoriteLesson: string;
}

export interface MissionProgressRecord {
  completed: boolean;
  points: number;
  stars: 0 | 1 | 2 | 3;
  attempts: number;
  exploredCount: number;
}

export interface SummativeResult {
  submitted: boolean;
  correctCount: number;
  totalQuestions: number;
  scorePercent: number;
  answers: Record<string, number | boolean | string[]>;
  weakObjectiveCodes: string[];
  completedAt: string;
}

export interface StudentProgressState {
  studentName: string;
  studentClass: string;
  soundEnabled: boolean;
  missions: Record<MissionId, MissionProgressRecord>;
  earnedBadges: string[];
  summative: SummativeResult | null;
  reflection: ReflectionData | null;
  lastUpdated: string;
}
