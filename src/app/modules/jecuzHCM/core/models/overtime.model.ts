export interface OvertimeTypeModel {
  id: number | string;
  code: string;
  description: string;
  multiplier: number;
  companyId: number | string;
  createdAt?: string;
  updatedAt?: string;
}

export interface OvertimeModel {
  id?: number | string;
  referenceDate: string;
  hoursDec: number;
  overtimeType: OvertimeTypeModel;
  approved: boolean;
  remarks: string;
  companyId: number | string;
  createdAt?: string;
  updatedAt?: string;
}
