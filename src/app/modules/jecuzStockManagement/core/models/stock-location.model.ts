export interface StockLocationModel {
  id?: number;
  uuid?: string;
  tenantId?: number;
  locationBinId: number;
  productId: number;
  lotId?: number | null;
  quantity: number;
  lastMoved?: string;
  createdAt?: string;
  updatedAt?: string;
  tenantUuid?: string;
}

export type StockLocationRequest = Partial<StockLocationModel>;
