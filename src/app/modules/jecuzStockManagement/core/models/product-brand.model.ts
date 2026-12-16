export interface ProductBrandModel {
  id?: number;
  uuid?: string;
  tenantId?: number;
  brandName: string;
  tenantUuid?: string;
}

export type ProductBrandRequest = Partial<ProductBrandModel>;
