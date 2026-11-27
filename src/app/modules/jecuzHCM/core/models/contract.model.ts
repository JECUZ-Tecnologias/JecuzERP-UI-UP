export interface ContractModel {
  id?: number | string;
  employeeId: number | string;
  categoryLevelId: number | string;
  baseSalary: number;
  daysOfWork: number | string;
  vacationDays: number | string;
  contractTypeId: number | string;
  startDate: string; // ISO format
  endDate?: string | null; // ISO format
  renewalTypeId: number | string;
  companyId: number | string;
  createdAt?: string;
  updatedAt?: string;
}