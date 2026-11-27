export interface CreateDocumentDto {
  companyId: number;
  documentTypeId: number | null;
  documentNumber: string;
  documentIssuance: string;
  documentIssueDate: string | null;
  documentExpireDate: string | null;
  documentSignature: string;
  documentPlaceIssuance: string;
  documentFormat: string;
  documentSize: string;
  documentData: string;
  uuid: string;
  createdAt: string;
  updatedAt: string;
  isDeleted: boolean;
}
