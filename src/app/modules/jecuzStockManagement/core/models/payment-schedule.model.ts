export interface PaymentScheduleModel {
  id?: number;
  uuid?: string;
  tenantId?: number;
  tenantUuid?: string;
  supplierInvoiceId: number;
  dueDate: string;        // YYYY-MM-DD
  scheduledAmount: number;
  status: string;         // PENDING | PAID | CANCELLED
  paidAmount?: number;
  paidDate?: string | null; // YYYY-MM-DD
  paymentMethod?: string;
  transactionNumber?: number | null;
  notes?: string;
}

export type PaymentScheduleRequest = Partial<PaymentScheduleModel>;

