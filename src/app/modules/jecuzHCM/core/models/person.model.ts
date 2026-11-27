export interface PersonModel {
  id?: number;
  companyId: number;
  jaipPersonId?: number | null;
  firstName?: string;
  lastName: string;
  fullName: string;
  gender: string;
  birthDate: string;
  email: string;
  phone: string;
  documentNumber: string;
  nif: string;
  placeOfBirthId?: number | null;
  otherCitizenshipId?: number | null;
  addressId?: number | null;
  maritalStatusId?: number | null;
  fatherName: string;
  motherName: string;
  academicInstitutionId?: number | null;
  academicLevelId?: number | null;
  height?: number;
  createdAt?: string;
  updatedAt?: string;
  deletedAt?: string;
  isDeleted: boolean;
  uuid: string;
}
