export interface PayrollModel {
  id?: number | string;
  year: number;
  month: number;
  startProcessingDate: string;
  endProcessingDate: string;
  processedByUserId: number | string;
  createdAt?: string;
  updatedAt?: string;
  companyId: number | string;
}