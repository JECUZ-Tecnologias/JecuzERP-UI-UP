export interface ProductModel {
  id?: number;
  uuid?: string;
  tenantId?: number;
  categoryId: number;
  brandId: number;
  unitOfMeasureId: number;
  sku: string;
  barcode: string;
  productName: string;
  isActive: boolean;
  stockControlEnabled: boolean;
  isService: boolean;
  isPerishable: boolean;
  warrantyDays: number;
  serviceDurationMinutes: number;
  requiresTechnician: boolean;
  deletedAt?: string | null;
  tenantUuid?: string;
}

export type ProductRequest = Partial<ProductModel>;
