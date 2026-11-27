export interface OvertimeTypeModel {
  id?: number | string;
  code: string;
  description: string;
  multiplier: number;
  createdAt?: string;
  updatedAt?: string;
  companyId: number | string;
}
