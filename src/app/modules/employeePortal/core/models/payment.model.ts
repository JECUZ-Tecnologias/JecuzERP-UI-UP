export type PaymentStatus = 'pending' | 'approved' | 'paid' | 'rejected' | 'cancelled';
export type AdvanceStatus = 'pending' | 'approved' | 'paid' | 'rejected';
export type BonusType = 'performance' | 'annual' | 'project' | 'referral' | 'spot';
export type ReimbursementType = 'travel' | 'meal' | 'training' | 'medical' | 'equipment' | 'other';
export type PayslipStatus = 'draft' | 'issued' | 'paid' | 'disputed';

export interface SalaryStructure {
  baseSalary: number;
  mealAllowance: number;
  transportAllowance: number;
  housingAllowance: number;
  otherAllowances: number;
  grossSalary: number;
  netSalary: number;
  currency: string;
  effectiveFrom: Date;
}

export interface Deduction {
  id: number;
  name: string;
  type: 'tax' | 'social' | 'insurance' | 'advance' | 'other';
  amount: number;
  percentage?: number;
  description?: string;
}

export interface MonthlySalary {
  month: string;
  year: number;
  structure: SalaryStructure;
  deductions: Deduction[];
  totalDeductions: number;
  netPaid: number;
  paymentDate: Date;
  status: PaymentStatus;
}

export interface Payslip {
  id: number;
  month: string;
  year: number;
  issueDate: Date;
  paymentDate: Date;
  grossSalary: number;
  totalDeductions: number;
  netSalary: number;
  status: PayslipStatus;
  earnings: PayslipItem[];
  deductionsList: PayslipItem[];
}

export interface PayslipItem {
  code: string;
  description: string;
  quantity?: number;
  rate?: number;
  amount: number;
}

export interface Advance {
  id: number;
  amount: number;
  netAmount: number;
  requestDate: Date;
  approvalDate?: Date;
  paymentDate?: Date;
  installments: number;
  paidInstallments: number;
  remainingAmount: number;
  monthlyDeduction: number;
  status: AdvanceStatus;
  reason: string;
  approvedBy?: string;
}

export interface Bonus {
  id: number;
  type: BonusType;
  title: string;
  description: string;
  amount: number;
  paymentDate: Date;
  status: PaymentStatus;
  approvedBy?: string;
  taxRate: number;
  netAmount: number;
}

export interface Reimbursement {
  id: number;
  type: ReimbursementType;
  title: string;
  description: string;
  amount: number;
  requestDate: Date;
  approvalDate?: Date;
  paymentDate?: Date;
  status: PaymentStatus;
  receiptAttached: boolean;
  approvedBy?: string;
  notes?: string;
}

export interface PaymentHistory {
  id: number;
  month: string;
  year: number;
  grossAmount: number;
  totalDeductions: number;
  netAmount: number;
  paymentDate: Date;
  bankAccount: string;
  reference: string;
  status: PaymentStatus;
}

export interface PaymentSummary {
  currentGross: number;
  currentNet: number;
  nextPaymentDate: Date;
  ytdGross: number;
  ytdNet: number;
  ytdDeductions: number;
  currency: string;
  avgMonthlyNet: number;
}