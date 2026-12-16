export interface SupplierRatingModel {
  id?: number;
  uuid?: string;
  tenantId?: number;
  tenantUuid?: string;
  supplierId: number;
  evaluationDate: string; // YYYY-MM-DD
  deliveryPunctualityScore: number;
  quantityAccuracyScore: number;
  productQualityScore: number;
  documentationScore: number;
  complaintResponseScore: number;
  notes?: string;
  evaluatedBy?: number;
}

export type SupplierRatingRequest = Partial<SupplierRatingModel>;

