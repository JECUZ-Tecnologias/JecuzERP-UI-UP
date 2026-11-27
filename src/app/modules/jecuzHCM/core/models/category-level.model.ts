export interface CategoryLevelModel {
  id?: number;
  categoryId: number;
  code: string;
  name: string;
  description?: string;
  minSalary: number;
  maxSalary: number;
  companyId: number;
  createdAt?: string | Date;
  updatedAt?: string | Date;
}