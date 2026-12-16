export interface GoodsReceiptModel {
  id?: number;
  uuid?: string;
  tenantId?: number;
  tenantUuid?: string;
  purchaseOrderId?: number | null;
  receiptNumber: string;
  receiptDate: string; // ISO DateTime
  receivedBy?: number | null;
  documentNumber?: string;
}

export type GoodsReceiptRequest = Partial<GoodsReceiptModel>;

