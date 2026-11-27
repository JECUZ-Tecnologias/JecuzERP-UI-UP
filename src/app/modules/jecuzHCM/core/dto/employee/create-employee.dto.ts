export interface CreateEmployeeDto {
  personId: number;
  employeeTypeId: number | undefined;
  employeeCode: string;
  branchId: number | undefined;
  nif: string;
  bankId: number | undefined;
  iban: string;
  admissionDate: string | undefined;
  terminationDate: string | null | undefined;
  observation: string;
  statusId: number | undefined;
  createdAt: string;
  updatedAt: string;
  companyId: number;
}
