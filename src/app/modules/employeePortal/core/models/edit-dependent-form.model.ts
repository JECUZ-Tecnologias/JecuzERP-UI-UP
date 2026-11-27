export type RelationshipType = 'filho' | 'filha' | 'conjuge' | 'pai' | 'mae' | 'outro';

export interface EditDependentForm {
  fullName: string;
  relationship: RelationshipType;
  birthDate: string;       // formato yyyy-MM-dd
  gender: 'male' | 'female';
  nif: string;
  fiscalDependent: boolean;
  healthInsurance: boolean;
}

export interface EditDependentFormResult {
  success: boolean;
  data?: EditDependentForm;
  message?: string;
}