export interface TaxChargeModel {
  id?: number | string;
  taxCode: string;
  taxName: string;
  taxChargeTypeId: number | string;
  percentValue: number;
  description: string;
  companyId: number | string;
  createdAt?: string;
  updatedAt?: string;
}
