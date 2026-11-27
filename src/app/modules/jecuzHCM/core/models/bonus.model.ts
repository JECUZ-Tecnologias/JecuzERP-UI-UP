export interface BonusModel {
  id?: number | string;
  employeeId: number | string;
  referenceYear: number;
  type: string;
  amount: number;
  approved: boolean;
  paymentDate: string;
  companyId: number | string;
  createdAt?: string;
  updatedAt?: string;
}
