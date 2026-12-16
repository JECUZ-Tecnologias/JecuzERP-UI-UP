export interface LocationBinModel {
  id?: number;
  uuid?: string;
  tenantId?: number;
  warehouseId: number;
  locationName: string;
  zoneCode: string;
  rackCode: string;
  shelfCode: string;
  binCode: string;
  barcode: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
  tenantUuid?: string;
}

export type LocationBinRequest = Partial<LocationBinModel>;
