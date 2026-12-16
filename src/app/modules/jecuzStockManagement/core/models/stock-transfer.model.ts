export interface StockTransferModel {
  id?: number;
  uuid?: string;
  tenantId?: number;
  tenantUuid?: string;
  fromWarehouseId: number;
  toWarehouseId: number;
  productId: number;
  lotId: number;
  quantity: number;
  transferDate: string; // ISO DateTime
  status: string;       // PENDING | IN_TRANSIT | COMPLETED | CANCELLED
}

export type StockTransferRequest = Partial<StockTransferModel>;

