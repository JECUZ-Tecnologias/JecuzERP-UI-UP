export interface JobRoleModel {
  id?: number | string;
  code: string;
  name: string;
  description: string;
  createdAt?: string;
  updatedAt?: string;
  companyId: number | string;
}
