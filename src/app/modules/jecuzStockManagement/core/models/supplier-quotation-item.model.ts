export interface SupplierQuotationItemModel {
  id?: number;
  uuid?: string;
  tenantId?: number;
  tenantUuid?: string;
  quotationId: number;
  requisitionItemId?: number | null;
  quantityOffered: number;
  unitPrice: number;
  discountPercent?: number;
  deliveryDays?: number;
  notes?: string;
}

export type SupplierQuotationItemRequest = Partial<SupplierQuotationItemModel>;

