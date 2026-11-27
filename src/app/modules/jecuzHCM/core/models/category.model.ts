export interface CategoryModel {
  id?: number;
  code: string;
  nome: string; 
  description?: string;
  jobRoleId: number;
  companyId: number;
  createdAt?: string | Date;
  updatedAt?: string | Date;
}