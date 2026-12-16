export interface ProductLotModel {
  id?: number;
  uuid?: string;
  tenantId?: number;
  productId: number;
  lotNumber: string;
  manufacturingDate: string; // YYYY-MM-DD
  expiryDate: string;        // YYYY-MM-DD
  supplierId?: number;
  tenantUuid?: string;
}

export type ProductLotRequest = Partial<ProductLotModel>;
