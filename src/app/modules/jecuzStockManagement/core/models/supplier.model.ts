export interface SupplierModel {
  id?: number;
  uuid?: string;
  tenantId?: number;
  tenantUuid?: string;
  supplierName: string;
  contact?: string;
  phone?: string;
  email?: string;
  taxNumber?: string;
  address?: string;
  isActive: boolean;
  isHomologated?: boolean;
  homologationDate?: string | null;
  iqfScore?: number;
  iqfLastCalculation?: string | null;
  paymentTermDays?: number;
  bankIban?: string;
  bankSwift?: string;
  deletedAt?: string | null;
}

export type SupplierRequest = Partial<SupplierModel>;
