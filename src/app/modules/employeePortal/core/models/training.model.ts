export type TrainingCategory = 'technical' | 'soft-skills' | 'leadership' | 'compliance' | 'language' | 'other';
export type TrainingLevel = 'beginner' | 'intermediate' | 'advanced';
export type TrainingModality = 'online' | 'presential' | 'hybrid';
export type EnrollmentStatus = 'enrolled' | 'in-progress' | 'completed' | 'failed' | 'cancelled';
export type GoalStatus = 'pending' | 'in-progress' | 'completed' | 'cancelled';
export type GoalPriority = 'low' | 'medium' | 'high';

export interface TrainingCourse {
  id: number;
  title: string;
  description: string;
  category: TrainingCategory;
  level: TrainingLevel;
  modality: TrainingModality;
  durationHours: number;
  instructor: string;
  provider: string;
  imageUrl?: string;
  mandatory: boolean;
  rating: number;
  enrolledCount: number;
  maxCapacity: number;
  startDate: Date;
  endDate: Date;
  isEnrolled?: boolean;
}

export interface TrainingEnrollment {
  id: number;
  courseId: number;
  courseTitle: string;
  category: TrainingCategory;
  status: EnrollmentStatus;
  progressPercent: number;
  enrolledAt: Date;
  startedAt?: Date;
  completedAt?: Date;
  grade?: number;
  certificateUrl?: string;
  durationHours: number;
  instructor: string;
  imageUrl?: string;
}

export interface DevelopmentGoal {
  id: number;
  title: string;
  description: string;
  status: GoalStatus;
  priority: GoalPriority;
  targetDate: Date;
  progressPercent: number;
  category: TrainingCategory;
  trainingCourseId?: number;
  trainingCourseTitle?: string;
}

export interface DevelopmentPlan {
  id: number;
  employeeId: string;
  year: number;
  careerObjective: string;
  strengths: string;
  areasToImprove: string;
  manager: string;
  lastUpdated: Date;
  goals: DevelopmentGoal[];
}

export interface EnrollmentPayload {
  courseId: number;
  motivation: string;
  acknowledgeMandatory: boolean;
}

export interface GoalPayload {
  title: string;
  description: string;
  priority: GoalPriority;
  category: TrainingCategory;
  targetDate: string;
  trainingCourseId?: number;
}