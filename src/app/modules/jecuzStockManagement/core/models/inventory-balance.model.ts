export interface InventoryBalanceModel {
  id?: number;
  uuid?: string;
  tenantId?: number;
  tenantUuid?: string;
  warehouseId: number;
  productId: number;
  lotId?: number | null;
  quantityOnHand: number;
  lastUpdated: string; // ISO DateTime
}

export type InventoryBalanceRequest = Partial<InventoryBalanceModel>;

