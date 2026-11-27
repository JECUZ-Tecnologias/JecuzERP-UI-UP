export interface DocumentModel {
  id?: number | null;
  documentTypeId: number | null;
  documentNumber: string;
  documentIssuance: string;
  documentIssueDate: string | null;
  documentExpireDate: string | null;
  documentSignature?: string;
  documentPlaceIssuance?: string;
  documentFormat?: string;
  documentSize?: string;
  createdAt?: string;
  updatedAt?: string;
  documentData?: string; // String Base64
  companyId?: number;
  isDeleted?: boolean;
  deletedAt?: string | null;
  uuid?: string;
}
