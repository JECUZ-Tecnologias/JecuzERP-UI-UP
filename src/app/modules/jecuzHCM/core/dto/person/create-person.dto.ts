export interface CreatePersonDto {
  companyId: number;
  jaipPersonId: number | null;
  firstName: string;
  lastName: string;
  fullName: string;
  gender: string;
  birthDate: string;
  email: string;
  phone: string;
  nif: string;
  documentNumber: string;
  placeOfBirthId: number | null;
  otherCitizenshipId: number | null;
  addressId: number | null;
  maritalStatusId: number | null;
  fatherName: string;
  motherName: string;
  academicInstitutionId: number | null;
  academicLevelId: number | null;
  dependent_children: number;
  countryOrigin_id: number | null;
  cityFormationId: number | null;
  height: number;
  uuid: string;
  createdAt: string;
  updatedAt: string;
  isDeleted: boolean;
}
