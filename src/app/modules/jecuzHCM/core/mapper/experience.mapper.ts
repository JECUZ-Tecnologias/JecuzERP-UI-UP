import { FormArray, FormGroup, NonNullableFormBuilder } from '@angular/forms';
import { CreateExperienceDto } from '@core/dto/experience/create-experience.dto';
import { UpdateExperienceDto } from '@core/dto/experience/update-experience.dto';
import { MapperUtil } from '@core/shared/utils/mapper.util';
import { EmployeeContinueForm } from '@modules/admin/management-employees/employee/employee-continue-form/employee-continue-form';

export class ExperienceMapper {
  public static patchExperienceForm(
    experiences: any[],
    formArray: FormArray,
    fb: NonNullableFormBuilder,
  ): void {
    formArray.clear();

    if (!Array.isArray(experiences)) return;

    experiences.forEach((exp) => {
      const group = EmployeeContinueForm.createExperienceGroup(fb, exp);
      formArray.push(group);
    });
  }

  static toExperiencePayload(formValues: any): any {
    const experiences = formValues.professional_experience || [];

    return experiences.map((exp: any) => ({
      ...exp,

      companyName: exp.companyName || undefined,
      cityId: exp.cityId ? Number(exp.cityId) : undefined,
      roleDescription: exp.roleDescription || undefined,
      startDate: exp.startDate || undefined,
      endDate: exp.endDate || undefined,
    }));
  }

  static toCreateDto(exp: any, personId: number): CreateExperienceDto {
    return {
      personId: personId,
      companyName: MapperUtil.toString(exp.companyName),
      cityId: MapperUtil.toNumber(exp.cityId) ?? 0,
      roleDescription: MapperUtil.toString(exp.roleDescription),
      startDate:
        MapperUtil.toIsoDate(exp.startDate) ?? new Date().toISOString(),
      endDate: MapperUtil.toIsoDate(exp.endDate),
      companyId: 1,
      isDeleted: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      uuid: crypto.randomUUID(),
    };
  }

  static toUpdateDto(item: any): UpdateExperienceDto {
    if (!item) return {} as UpdateExperienceDto;

    const now = new Date().toISOString();

    return {
      id: MapperUtil.toNumber(item.id) ?? undefined,
      personId: MapperUtil.toNumber(item.personId) ?? undefined,
      companyName: MapperUtil.toString(item.companyName),
      cityId: MapperUtil.toNumber(item.cityId) ?? 0,
      roleDescription: MapperUtil.toString(item.roleDescription),
      startDate: MapperUtil.toIsoDate(item.startDate) ?? now,
      endDate: MapperUtil.toIsoDate(item.endDate),
      createdAt: item.createdAt || now,
      updatedAt: now,
      companyId: 1,
      isDeleted: item.isDeleted ?? false,
      deletedAt: item.isDeleted ? item.deletedAt || now : null,
      uuid: item.uuid || crypto.randomUUID(),
    };
  }
}
