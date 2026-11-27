export interface PersonalInfo {
  firstName: string;
  lastName: string;
  fullName: string;
  photoUrl: string;
  birthDate: Date;
  gender: 'male' | 'female' | 'other';
  nationality: string;
  maritalStatus: string;
  position: string;
  department: string;
  employeeId: string;
  hireDate: Date;
}

export interface Identification {
  type: string;
  number: string;
  issueDate: Date;
  expiryDate: Date;
  issuePlace: string;
}

export interface Address {
  street: string;
  number: string;
  neighborhood: string;
  city: string;
  province: string;
  country: string;
  postalCode: string;
}

export interface Contact {
  type: 'phone' | 'mobile' | 'email';
  value: string;
  isPrimary: boolean;
}

export interface PersonalProfile {
  personalInfo: PersonalInfo;
  identifications: Identification[];
  address: Address;
  contacts: Contact[];
}
