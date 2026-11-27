export interface Dependent {
  id: number;
  fullName: string;
  relationship: 'filho' | 'filha' | 'conjuge' | 'pai' | 'mae' | 'outro';
  birthDate: Date;
  gender: 'male' | 'female';
  nif: string;
  fiscalDependent: boolean;
  healthInsurance: boolean;
  photoUrl?: string;
}

export interface DependentProfile {
  dependents: Dependent[];
  maxAllowed: number;
}