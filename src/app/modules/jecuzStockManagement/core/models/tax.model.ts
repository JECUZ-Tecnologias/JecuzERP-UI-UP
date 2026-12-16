export interface TaxModel {
  id?: number;
  uuid?: string;
  tenantId?: number;
  tenantUuid?: string;
  taxName: string;
  taxType: string; // VAT | SALES_TAX | WITHHOLDING | EXCISE
  rate: number;    // e.g. 14 for 14%
  isCompound: boolean;
}

export type TaxRequest = Partial<TaxModel>;

