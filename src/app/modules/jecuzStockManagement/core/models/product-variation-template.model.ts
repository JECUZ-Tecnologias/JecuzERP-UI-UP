export interface ProductVariationTemplateModel {
  id?: number;
  uuid?: string;
  tenantId?: number;
  tenantUuid?: string;
  attributeName: string; // Ex: Cor, Tamanho, Voltagem
}

export type ProductVariationTemplateRequest = Partial<ProductVariationTemplateModel>;

