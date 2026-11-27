export type EvaluationStatus = 'pending' | 'self-evaluation' | 'manager-review' | 'calibration' | 'completed' | 'acknowledged';
export type EvaluationPeriod = 'q1' | 'q2' | 'q3' | 'q4' | 'annual';
export type EvaluationType = 'self' | 'manager' | 'peers' | 'subordinates' | '360';
export type RatingLevel = 1 | 2 | 3 | 4 | 5;
export type GoalStatus = 'pending' | 'in-progress' | 'completed' | 'at-risk' | 'cancelled';
export type GoalPriority = 'low' | 'medium' | 'high' | 'critical';

export interface EvaluationScore {
  competence: string;
  category: 'technical' | 'behavioral' | 'leadership' | 'results';
  selfScore?: RatingLevel;
  managerScore?: RatingLevel;
  finalScore?: RatingLevel;
  weight: number;
  comment?: string;
}

export interface Evaluation {
  id: number;
  type: EvaluationType;
  period: EvaluationPeriod;
  year: number;
  title: string;
  status: EvaluationStatus;
  startDate: Date;
  dueDate: Date;
  completedAt?: Date;
  evaluator: string;
  evaluatorRole: string;
  overallScore?: number;
  potential?: 'low' | 'medium' | 'high' | 'star';
  performance?: 'below' | 'meets' | 'exceeds' | 'outstanding';
  scores: EvaluationScore[];
  strengths: string;
  improvements: string;
  managerComment?: string;
  developmentPlan?: string;
}

export interface EvaluationSummary {
  currentCycle: string;
  status: EvaluationStatus;
  daysRemaining: number;
  overallScore: number;
  lastEvaluation: Date;
  nextEvaluation: Date;
  trend: 'up' | 'stable' | 'down';
  avgSelfScore: number;
  avgManagerScore: number;
  potential: 'low' | 'medium' | 'high' | 'star';
  performance: 'below' | 'meets' | 'exceeds' | 'outstanding';
}

export interface Objective {
  id: number;
  title: string;
  description: string;
  category: 'business' | 'personal' | 'team' | 'strategic';
  priority: GoalPriority;
  status: GoalStatus;
  progressPercent: number;
  startDate: Date;
  targetDate: Date;
  completedAt?: Date;
  weight: number;
  keyResults: KeyResult[];
  owner: string;
  stakeholders: string[];
  alignment: string;
}

export interface KeyResult {
  id: number;
  description: string;
  target: string;
  current: string;
  progressPercent: number;
  status: 'on-track' | 'at-risk' | 'off-track' | 'completed';
}

export interface ObjectivesSummary {
  total: number;
  inProgress: number;
  completed: number;
  atRisk: number;
  avgProgress: number;
  alignmentScore: number;
}