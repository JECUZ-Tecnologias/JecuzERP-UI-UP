import { FormControl, FormArray, FormGroup } from '@angular/forms';

export interface EmployeePersonalFormGroup {
  firstName: FormControl<string>;
  lastName: FormControl<string>;
  gender_id: FormControl<string>;
  birth_date: FormControl<string>;
  email: FormControl<string>;
  phone: FormControl<string>;
  father_name: FormControl<string>;
  mother_name: FormControl<string>;
  birthPlace_id: FormControl<string>;
  nationality_id: FormControl<string>;
  marital_status_id: FormControl<string>;
  academic_institution_id: FormControl<string>;
  academic_level_id: FormControl<string>;
  // Campos de Documento tratados no mesmo passo visual
  document_type: FormControl<string>;
  documentNumber: FormControl<string>;
  documentIssuance: FormControl<string>;
  documentIssueDate: FormControl<string>;
  documentExpireDate: FormControl<string>;
  documentPlaceIssuance: FormControl<string>;
  documentSignature: FormControl<string>;
  documentFormat: FormControl<string>;
  documentSize: FormControl<number | null>;
  documentData: FormControl<string>;
}

export type EmployeeWorkFormGroup = {
  // Dados do Colaborador
  nif: FormControl<string>;
  employeeTypeId: FormControl<number | null>;
  jobRoleId: FormControl<number | null>;
  admissionDate: FormControl<string>;
  terminationDate: FormControl<string>;
  
  // Dados Financeiros
  bankId: FormControl<string>;
  iban: FormControl<string>;
  
  // Estrutura Orgânica
  categoryLevelId: FormControl<number | null>;
  statusId: FormControl<number | null>;
  branchId: FormControl<number | null>;
  direction_id: FormControl<number | null>;
  department_id: FormControl<number | null>;
  section_id: FormControl<number | null>;
  core_id: FormControl<number | null>;
  manager: FormControl<boolean>;
};
 
export type EmployeeContinueFormGroup = {
  companyName: FormControl<string | null>;
  cityId: FormControl<string | null>;
  roleDescription: FormControl<string>;
  startDate: FormControl<string | null>;
  endDate: FormControl<string | null>;
};

export type EmployeePayrollFormGroup = {
  contractTypeId: FormControl<number | null>;
  baseSalary: FormControl<number | null>;
  daily_salary: FormControl<number | null>;
  hourly_salary: FormControl<number | null>;
  calculate_social_security: FormControl<boolean | null>;
  calculate_irt: FormControl<boolean | null>;
  categoryLevelId: FormControl<number | null>;
  work_schedule: FormControl<string | null>;
  startDate: FormControl<string | null>; 
  endDate: FormControl<string | null>;
  vacationDays: FormControl<number | null>;
  daysOfWork: FormControl<number | null>;
  renewalTypeId: FormControl<number | null>;
};

export type EmployeeDataForm = {
  personal: FormGroup<EmployeePersonalFormGroup>;
  work: FormGroup<EmployeeWorkFormGroup>;
  continue: FormGroup<EmployeeContinueFormGroup>;
  payroll: FormGroup<EmployeePayrollFormGroup>;
};
