export type GenderOption = 'male' | 'female' | 'other';

export interface EditPersonalForm {
  firstName: string;
  lastName: string;
  birthDate: string;       // formato yyyy-MM-dd
  gender: GenderOption;
  nationality: string;
  maritalStatus: string;
  phone: string;
  email: string;
  street: string;
  number: string;
  neighborhood: string;
  city: string;
  province: string;
  country: string;
  postalCode: string;
}

export interface EditPersonalFormResult {
  success: boolean;
  data?: EditPersonalForm;
  message?: string;
}