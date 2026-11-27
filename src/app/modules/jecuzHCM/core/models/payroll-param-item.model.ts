export interface PayrollParamItemModel {
  id?: number | string;
  payrollParamId: number | string;
  taxChargeId: number | string;
  value: number;
  isFixedValues: boolean;
  companyId: number | string;
  createdAt?: string;
  updatedAt?: string;
}
