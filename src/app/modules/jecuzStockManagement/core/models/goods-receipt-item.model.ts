export interface GoodsReceiptItemModel {
  id?: number;
  uuid?: string;
  tenantId?: number;
  tenantUuid?: string;
  receiptId: number;
  productId: number;
  lotId?: number | null;
  quantityReceived: number;
  unitCost: number;
}

export type GoodsReceiptItemRequest = Partial<GoodsReceiptItemModel>;

