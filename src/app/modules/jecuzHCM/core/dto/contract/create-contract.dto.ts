export interface CreateContractDto {
  employeeId: number;
  categoryLevelId: number;
  baseSalary: number;
  daysOfWork: number;
  vacationDays: number;
  contractTypeId: number;
  startDate: string;
  endDate: string | null;
  renewalTypeId: number;
  companyId: number;
  createdAt: string;
  updatedAt: string;
}
