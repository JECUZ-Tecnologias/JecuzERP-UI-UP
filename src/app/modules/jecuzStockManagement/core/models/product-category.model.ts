export interface ProductCategoryModel {
  id?: number;
  uuid?: string;
  tenantId?: number;
  parentCategoryId?: number | null;
  categoryName: string;
  tenantUuid?: string;
}

export type ProductCategoryRequest = Partial<ProductCategoryModel>;
