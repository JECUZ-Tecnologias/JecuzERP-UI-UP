export interface PersonDocumentModel {
  id: number;
  personId: number;
  documentId: number;
  obs?: string | null;
  companyId: number;
  isDeleted: boolean;
  uuid: string;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}