export interface EmployeeBranchAssignmentModel {
  id?: number;
  branchId: number;
  employeeId: number;
  jobRoleId: number;
  categoryLevelId: number;
  startDate: string;
  endDate?: string | null;
  statusId: number;
  companyId: number;
  observation?: string;
  createdAt?: string;
  updatedAt?: string;
  deleted?: boolean;
  manager?: boolean;
} 