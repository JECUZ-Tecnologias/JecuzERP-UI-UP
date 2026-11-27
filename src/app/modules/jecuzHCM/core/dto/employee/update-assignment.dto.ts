export interface UpdateAssignmentDto {
  branchId?: number;
  employeeId: number; // Necessário para identificar o vínculo
  jobRoleId?: number;
  categoryLevelId?: number;
  startDate?: string;
  endDate?: string | null;
  statusId?: number;
  updatedAt: string;
  manager: boolean; // Mantendo o tipo conforme seu DTO de criação
}
