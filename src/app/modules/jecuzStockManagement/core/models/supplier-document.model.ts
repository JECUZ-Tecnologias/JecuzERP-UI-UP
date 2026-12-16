export interface SupplierDocumentModel {
  id?: number;
  uuid?: string;
  tenantId?: number;
  tenantUuid?: string;
  supplierId: number;
  documentType: string;
  documentNumber: string;
  documentUrl: string;
  expiryDate?: string;    // YYYY-MM-DD
  isValid: boolean;
  uploadedAt?: string;    // ISO DateTime
  uploadedBy?: number;
  notes?: string;
}

export type SupplierDocumentRequest = Partial<SupplierDocumentModel>;

