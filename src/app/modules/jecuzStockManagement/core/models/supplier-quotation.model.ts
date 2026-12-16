export interface SupplierQuotationModel {
  id?: number;
  uuid?: string;
  tenantId?: number;
  tenantUuid?: string;
  requisitionId?: number | null;
  supplierId: number;
  quotationNumber: string;
  quotationDate: string; // YYYY-MM-DD
  validUntil: string;    // YYYY-MM-DD
  deliveryDays?: number;
  paymentTerms?: string;
  status: string;        // PENDING | ACCEPTED | REJECTED | EXPIRED
  totalAmount: number;
  currency?: string;
  exchangeRate?: number;
  notes?: string;
  receivedAt?: string | null;
  acceptedAt?: string | null;
}

export type SupplierQuotationRequest = Partial<SupplierQuotationModel>;

