export interface ProductSerialModel {
  id?: number;
  uuid?: string;
  tenantId?: number;
  tenantUuid?: string;
  productId: number;
  lotId?: number | null;
  serialNumber: string;
  isSold: boolean;
}

export type ProductSerialRequest = Partial<ProductSerialModel>;

