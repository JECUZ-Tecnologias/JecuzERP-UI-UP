export type BenefitType = 'health' | 'life-insurance' | 'meal' | 'transport' | 'housing' | 'education' | 'wellness' | 'retirement' | 'dental' | 'other';
export type BenefitStatus = 'active' | 'pending' | 'suspended' | 'cancelled';
export type BenefitActionType = 'enrolled' | 'cancelled' | 'modified' | 'suspended' | 'reactivated';
export type BenefitFrequency = 'monthly' | 'annual' | 'one-time';

export interface Beneficiary {
  name: string;
  relationship: string;
  birthDate?: Date;
  coveragePercent: number;
}

export interface MyBenefit {
  id: number;
  benefitId: number;
  name: string;
  provider: string;
  type: BenefitType;
  status: BenefitStatus;
  enrollmentDate: Date;
  startDate: Date;
  endDate?: Date;
  monthlyDeduction: number;
  companyContribution: number;
  coverage: string;
  policyNumber?: string;
  beneficiaries?: Beneficiary[];
}

export interface AvailableBenefit {
  id: number;
  name: string;
  provider: string;
  type: BenefitType;
  description: string;
  coverage: string;
  frequency: BenefitFrequency;
  employeeContribution: number;
  companyContribution: number;
  requirements: string[];
  documents: string[];
  eligibilityMonths: number;
  isEnrolled: boolean;
  isEligible: boolean;
  popular?: boolean;
  icon: string;
  color: string;
}

export interface BenefitHistoryEntry {
  id: number;
  benefitId: number;
  benefitName: string;
  benefitType: BenefitType;
  action: BenefitActionType;
  date: Date;
  previousValue?: string;
  newValue?: string;
  reason?: string;
  performedBy: string;
}

export interface BenefitsSummary {
  totalActive: number;
  monthlyDeductions: number;
  companyContribution: number;
  availableToEnroll: number;
  nextReview: Date;
}