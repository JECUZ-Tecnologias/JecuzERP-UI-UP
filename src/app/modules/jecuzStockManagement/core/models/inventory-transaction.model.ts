export interface InventoryTransactionModel {
  id?: number;
  uuid?: string;
  tenantId?: number;
  tenantUuid?: string;
  warehouseId: number;
  productId: number;
  lotId?: number | null;
  transactionType: string; // IN | OUT | ADJUSTMENT | TRANSFER
  referenceType?: string;  // SERVICE | RETURN | PURCHASE_ORDER | SALE | TRANSFER | ADJUSTMENT
  referenceId?: number | null;
  quantityChange: number;
  balanceAfter: number;
  transactionDate: string; // ISO DateTime
  createdBy?: number;
}

export type InventoryTransactionRequest = Partial<InventoryTransactionModel>;

