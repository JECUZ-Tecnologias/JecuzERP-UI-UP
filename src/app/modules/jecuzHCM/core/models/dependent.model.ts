export interface DependentModel {
  id?: number | string;
  employeeId: number | string;
  fullName: string;
  birthDate: string;
  dependentTypeId: number | string;
  eligible: boolean;
  active: boolean;
  createdAt?: string;
  updatedAt?: string;
  companyId: number | string;
}