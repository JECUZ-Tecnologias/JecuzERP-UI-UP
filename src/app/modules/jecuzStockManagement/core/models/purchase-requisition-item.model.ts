export interface PurchaseRequisitionItemModel {
  id?: number;
  uuid?: string;
  tenantId?: number;
  tenantUuid?: string;
  requisitionId: number;
  quantityRequested: number;
  quantityApproved?: number;
  urgencyNote?: string;
}

export type PurchaseRequisitionItemRequest = Partial<PurchaseRequisitionItemModel>;

