export interface UpdatePersonDto {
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
  updatedAt: string;
}
