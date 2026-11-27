export interface UpdateDocumentDto {
  documentTypeId: number | null;
  documentNumber: string;
  documentIssuance: string;
  documentIssueDate: string | null;
  documentExpireDate: string | null;
  documentPlaceIssuance: string;
  documentData?: string;
  updatedAt: string;
}
