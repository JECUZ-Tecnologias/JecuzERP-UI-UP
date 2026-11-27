export interface EmployeeTypeModel {
  id?: number;
  code: string;
  name: string;
  description?: string;
  companyId: number;
  createdAt?: string | Date;
  updatedAt?: string | Date;
}