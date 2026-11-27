export interface AcademicLevelModel {
  id?: number;
  code: string;
  name: string;
  description?: string;
  companyId: number;
  isDeleted: boolean;
  createdAt?: string | Date;
  updatedAt?: string | Date;
  deletedAt?: string | Date | null;
  uuid?: string;
}