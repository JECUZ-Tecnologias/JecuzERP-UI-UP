export type PromotionType = 'promotion' | 'progression' | 'lateral' | 'adjustment';
export type PromotionStatus = 'pending' | 'approved' | 'rejected';
export type VacancyStatus = 'open' | 'closed' | 'filled';
export type CompetenceLevel = 'basic' | 'intermediate' | 'advanced' | 'expert';

export interface CurrentRole {
  position: string;
  department: string;
  level: string;
  grade: string;
  manager: string;
  startDate: Date;
  yearsInRole: number;
  responsibilities: string[];
  workLocation: string;
  costCenter: string;
}

export interface RoleHistoryEntry {
  id: number;
  position: string;
  department: string;
  level: string;
  startDate: Date;
  endDate?: Date;
  reason: 'hire' | 'promotion' | 'progression' | 'transfer' | 'lateral';
  salaryAtTime: number;
  notes?: string;
}

export interface Promotion {
  id: number;
  type: PromotionType;
  fromPosition: string;
  toPosition: string;
  fromLevel: string;
  toLevel: string;
  fromSalary: number;
  toSalary: number;
  effectiveDate: Date;
  approvedBy: string;
  status: PromotionStatus;
  justification?: string;
}

export interface SalaryEvolution {
  year: number;
  month: string;
  baseSalary: number;
  totalCompensation: number;
  variation: number;
  event?: string;
}

export interface LevelChange {
  id: number;
  date: Date;
  fromLevel: string;
  toLevel: string;
  fromGrade: string;
  toGrade: string;
  reason: string;
  approvedBy: string;
}

export interface Competence {
  id: number;
  name: string;
  category: 'technical' | 'behavioral' | 'leadership' | 'digital';
  requiredLevel: CompetenceLevel;
  currentLevel: CompetenceLevel;
  gap: boolean;
  description: string;
}

export interface CareerPlan {
  id: number;
  targetPosition: string;
  targetDate: Date;
  progressPercent: number;
  mentor: string;
  strengths: string;
  gaps: string;
  actions: CareerAction[];
}

export interface CareerAction {
  id: number;
  title: string;
  description: string;
  deadline: Date;
  status: 'pending' | 'in-progress' | 'completed';
  category: 'training' | 'certification' | 'mentoring' | 'project';
}

export interface InternalVacancy {
  id: number;
  title: string;
  department: string;
  level: string;
  location: string;
  salaryRange: string;
  contractType: string;
  postedDate: Date;
  closingDate: Date;
  status: VacancyStatus;
  matchPercent: number;
  description: string;
  requirements: string[];
  applicants: number;
  isApplied?: boolean;
}

export interface CareerSummary {
  currentPosition: string;
  yearsInCompany: number;
  promotionsCount: number;
  progressionsCount: number;
  levelChangesCount: number;
  salaryGrowthPercent: number;
  nextReviewDate: Date;
}