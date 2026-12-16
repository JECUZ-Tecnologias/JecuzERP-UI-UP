export interface ProductVariationModel {
  id?: number;
  uuid?: string;
  tenantId?: number;
  tenantUuid?: string;
  parentProductId: number;
  childProductId: number;
  templateId: number;
  valueId: number;
}

export type ProductVariationRequest = Partial<ProductVariationModel>;

