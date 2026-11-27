export interface MaritalStatusModel {
  id?: number;
  code: string;
  description: string;
  companyId: number;
  isDeleted: boolean;
  createdAt?: string | Date;
  updatedAt?: string | Date;
  deletedAt?: string | Date | null;
  uuid?: string;
}