export interface ProductImageModel {
  id?: number;
  uuid?: string;
  tenantId?: number;
  tenantUuid?: string;
  productId: number;
  imageUrl: string;
  isPrimary: boolean;
}

export type ProductImageRequest = Partial<ProductImageModel>;

