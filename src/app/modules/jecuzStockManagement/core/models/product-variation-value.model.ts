export interface ProductVariationValueModel {
  id?: number;
  uuid?: string;
  tenantId?: number;
  tenantUuid?: string;
  templateId: number;
  attributeValue: string; // Ex: Azul, Preto, XL, 220V
}

export type ProductVariationValueRequest = Partial<ProductVariationValueModel>;

