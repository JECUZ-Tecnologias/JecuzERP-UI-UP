export interface PurchaseOrderModel {
  id?: number;
  uuid?: string;
  tenantId?: number;
  tenantUuid?: string;
  supplierId: number;
  warehouseId: number;
  orderNumber: string;
  orderDate: string;             // YYYY-MM-DD
  expectedDeliveryDate?: string; // YYYY-MM-DD
  status: string;                // DRAFT | PENDING | CONFIRMED | RECEIVED | CANCELLED
  totalAmount: number;
  createdBy?: number;
}

export type PurchaseOrderRequest = Partial<PurchaseOrderModel>;

