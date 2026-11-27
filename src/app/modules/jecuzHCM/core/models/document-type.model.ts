export interface DocumentTypeModel {
  id: number;
  uuid: string; 
  name: string; 
  description: string;
  companyId: number;
  isDeleted: boolean;
  createdAt?: string;
  updatedAt?: string;
  deletedAt?: string | null;
}