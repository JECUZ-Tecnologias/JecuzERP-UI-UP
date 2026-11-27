export interface IncentiveModel {
  id?: number | string;
  referenceMonth: number;
  referenceYear: number;
  type: string;
  amount: number;
  criteria: string;
  companyId: number | string;
  createdAt?: string;
  updatedAt?: string;
}
