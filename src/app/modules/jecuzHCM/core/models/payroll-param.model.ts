export interface PayrollParamModel {
  id?: number;
  code: string;
  name: string;
  description?: string;
  payrollParamTypeId: number;
  companyId: number;
  createdAt?: string | Date;
  updatedAt?: string | Date;
}