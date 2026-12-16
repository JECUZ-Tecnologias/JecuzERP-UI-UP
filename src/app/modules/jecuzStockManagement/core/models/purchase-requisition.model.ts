export interface PurchaseRequisitionModel {
  id?: number;
  uuid?: string;
  tenantId?: number;
  tenantUuid?: string;
  warehouseId: number;
  requisitionNumber: string;
  requisitionDate: string; // YYYY-MM-DD
  requestedBy: number;
  priority: string;        // LOW | MEDIUM | HIGH | URGENT
  status: string;          // PENDING | APPROVED | REJECTED | CANCELLED
  approvedBy?: number | null;
  approvedAt?: string | null;
  notes?: string;
}

export type PurchaseRequisitionRequest = Partial<PurchaseRequisitionModel>;

