export interface WarehouseModel {
  id?: number;
  uuid?: string;
  tenantId?: number;
  branchId: number;
  warehouseName: string;
  isActive: boolean;
  deletedAt?: string | null;
  tenantUuid?: string;
}

export type WarehouseRequest = Partial<WarehouseModel>;
