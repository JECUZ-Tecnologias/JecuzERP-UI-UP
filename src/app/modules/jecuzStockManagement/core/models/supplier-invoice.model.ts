export interface SupplierInvoiceModel {
  id?: number;
  uuid?: string;
  tenantId?: number;
  tenantUuid?: string;
  supplierId: number;
  purchaseOrderId?: number | null;
  receiptId?: number | null;
  invoiceNumber: string;
  invoiceDate: string;    // YYYY-MM-DD
  dueDate: string;        // YYYY-MM-DD
  amount: number;
  taxAmount: number;
  totalAmount: number;
  currency?: string;
  exchangeRate?: number;
  status: string;         // PENDING | PAID | OVERDUE | CANCELLED
  paymentTerms?: string;
  xmlUrl?: string;
  notes?: string;
  receivedAt?: string | null;
}

export type SupplierInvoiceRequest = Partial<SupplierInvoiceModel>;

