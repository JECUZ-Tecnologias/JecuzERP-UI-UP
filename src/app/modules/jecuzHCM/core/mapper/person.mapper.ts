// person.mapper.ts

import { CreatePersonDto } from '@core/dto/person/create-person.dto';
import { UpdatePersonDto } from '@core/dto/person/update-person.dto';
import { MapperUtil } from '@core/shared/utils/mapper.util';

export class PersonMapper {
  static toPersonalForm(data: any): any {
    return {
      ...data,
      firstName: data.firstName || data.fullName?.split(' ')[0] || '',
      lastName:
        data.lastName || data.fullName?.split(' ').slice(1).join(' ') || '',
      fullName:
        data.fullName ||
        `${data.firstName || ''} ${data.lastName || ''}`.trim(),
      birthDate: data.birthDate,
      gender: data.gender,

      addressId: data.addressId ? Number(data.addressId) : null,
      placeOfBirthId: data.placeOfBirthId ? Number(data.placeOfBirthId) : null,
      birthPlaceId: data.placeOfBirthId ? Number(data.placeOfBirthId) : null,
      otherCitizenshipId: data.otherCitizenshipId
        ? Number(data.otherCitizenshipId)
        : null,
      maritalStatusId: data.maritalStatusId
        ? Number(data.maritalStatusId)
        : null,
      academicInstitutionId: data.academicInstitutionId
        ? Number(data.academicInstitutionId)
        : null,
      academicLevelId: data.academicLevelId
        ? Number(data.academicLevelId)
        : null,

      fatherName: data.fatherName,
      motherName: data.motherName,
    };
  }

  static toCreateDto(form: any): CreatePersonDto {
    // FUNÇÃO AUXILIAR - RETORNA SEMPRE STRING
    const toIsoDate = (value: any): string => {
      if (!value) {
        return new Date().toISOString();
      }
      const date = new Date(value);
      if (isNaN(date.getTime())) {
        return new Date().toISOString();
      }
      return date.toISOString();
    };

    console.log('🔍 PersonMapper - Dados de entrada:', {
      firstName: form.firstName,
      lastName: form.lastName,
      birthDate: form.birthDate,
      documentNumber: form.documentNumber,
    });

    return {
      companyId: 1,
      jaipPersonId: null,
      firstName: MapperUtil.toString(form.firstName),
      lastName: MapperUtil.toString(form.lastName),
      fullName: `${form.firstName || ''} ${form.lastName || ''}`.trim(),
      gender: MapperUtil.toString(form.gender),
      birthDate: toIsoDate(form.birthDate),
      email: MapperUtil.toString(form.email),
      phone: MapperUtil.toString(form.phone),
      nif: MapperUtil.toString(form.nif),
      documentNumber: MapperUtil.toString(form.documentNumber),
      placeOfBirthId: MapperUtil.toNumber(form.placeOfBirthId) || 1,
      otherCitizenshipId: MapperUtil.toNumber(form.otherCitizenshipId) || 1,
      addressId: MapperUtil.toNumber(form.addressId),
      maritalStatusId: MapperUtil.toNumber(form.maritalStatusId),
      fatherName: MapperUtil.toString(form.fatherName),
      motherName: MapperUtil.toString(form.motherName),
      academicInstitutionId: MapperUtil.toNumber(form.academicInstitutionId),
      academicLevelId: MapperUtil.toNumber(form.academicLevelId),
      dependent_children: Number(form.dependent_children ?? 0),
      countryOrigin_id: MapperUtil.toNumber(form.countryOrigin_id) || 1,
      cityFormationId: MapperUtil.toNumber(form.cityFormationId),
      height: 0,
      uuid: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDeleted: false,
    };
  }

  static toUpdateDto(form: any, originalData: any): UpdatePersonDto {
    const toIsoDate = (value: any): string => {
      if (!value) return originalData.birthDate || new Date().toISOString();
      const date = new Date(value);
      if (isNaN(date.getTime()))
        return originalData.birthDate || new Date().toISOString();
      return date.toISOString();
    };

    return {
      ...originalData,
      firstName: MapperUtil.toString(form.firstName),
      lastName: MapperUtil.toString(form.lastName),
      fullName: `${form.firstName || ''} ${form.lastName || ''}`.trim(),
      gender: MapperUtil.toString(form.gender),
      birthDate: toIsoDate(form.birthDate),
      email: MapperUtil.toString(form.email),
      phone: MapperUtil.toString(form.phone),
      nif: MapperUtil.toString(form.nif),
      documentNumber: MapperUtil.toString(form.documentNumber),
      placeOfBirthId: MapperUtil.toNumber(form.placeOfBirthId),
      otherCitizenshipId: MapperUtil.toNumber(form.otherCitizenshipId),
      addressId: MapperUtil.toNumber(form.addressId),
      maritalStatusId: MapperUtil.toNumber(form.maritalStatusId),
      fatherName: MapperUtil.toString(form.fatherName),
      motherName: MapperUtil.toString(form.motherName),
      academicInstitutionId: MapperUtil.toNumber(form.academicInstitutionId),
      academicLevelId: MapperUtil.toNumber(form.academicLevelId),
      dependent_children: Number(form.dependent_children ?? 0),
      countryOrigin_id: MapperUtil.toNumber(form.countryOrigin_id),
      cityFormationId: MapperUtil.toNumber(form.cityFormationId),
      updatedAt: new Date().toISOString(),
    };
  }
}
