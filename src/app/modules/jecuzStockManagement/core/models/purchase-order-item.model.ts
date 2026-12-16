export interface PurchaseOrderItemModel {
  id?: number;
  uuid?: string;
  tenantId?: number;
  tenantUuid?: string;
  purchaseOrderId: number;
  productId: number;
  quantity: number;
  unitCost: number;
}

export type PurchaseOrderItemRequest = Partial<PurchaseOrderItemModel>;

