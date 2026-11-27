export interface PersonCreateDTO {
  fullName: string;
  lastName: string;
  gender: string;              // mapear de gender_id (número para string)
  birthDate: string;          // formato YYYY-MM-DD
  email?: string;
  phone?: string;
  documentNumber: string;
  placeOfBirthId: number;
  maritalStatusId: number;
  fatherName: string;
  motherName: string;
  academicInstitutionId?: number;
  academicLevelId?: number;
  addressId?: number;
  companyId?: number;
  jaipPersonId?: number;
  height?: number;
  otherCitizenshipId?: number;
}