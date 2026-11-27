export interface OrganicStructureType {
  id: number;
  name: string;
  description: string;
  code: string;
  createdAt: string;
  updatedAt: string;
  companyId: number;
  isDeleted: boolean;
  deletedAt: string | null;
  uuid: string;
  hierarchicalLevel?: number;
  jobRoleTypeId?: number | string;
}
