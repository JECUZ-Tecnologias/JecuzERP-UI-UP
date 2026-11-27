export interface UpdateEmployeeDto {
  id?: number;
  personId?: number;
  employeeTypeId?: number;
  employeeCode?: string;
  branchId?: number;
  nif?: string;
  bankId?: number;
  iban?: string;
  admissionDate?: string;
  terminationDate?: string | null;
  observation?: string;
  statusId?: number;
  createdAt?: string;
  updatedAt: string;
  companyId?: number;
}
