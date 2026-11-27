export interface CreateAssignmentDto {
  branchId: number | undefined;
  employeeId: number;
  jobRoleId: number | undefined;
  categoryLevelId: number | undefined;
  startDate: string | undefined;
  endDate: string | null | undefined;
  statusId: number | undefined;
  companyId: number;
  observation: string;
  createdAt: string;
  updatedAt: string;
  deleted: boolean;
  manager: boolean;
}
