import { MapperUtil } from '@core/shared/utils/mapper.util';
import { CreateEmployeeDto } from '@core/dto/employee/create-employee.dto';
import { CreateAssignmentDto } from '@core/dto/employee/create-assignment.dto';
import { UpdateEmployeeDto } from '@core/dto/employee/update-employee.dto';
import { UpdateAssignmentDto } from '@core/dto/employee/update-assignment.dto';

export class EmployeeMapper {
  static toWorkForm(data: any): any {
    const formatDate = (dateString: string | null | undefined) => {
      if (!dateString) return null;
      return dateString.includes('T') ? dateString.split('T')[0] : dateString;
    };

    return {
      ...data,
      employeeTypeId: data.employeeTypeId ? Number(data.employeeTypeId) : null,
      branchId: data.branchId ? Number(data.branchId) : null,
      bankId: data.bankId ? String(data.bankId) : null, // O form control parece esperar string para bankId
      nif: data.nif || '',
      iban: data.iban || '',
      jobRoleId: data.jobRoleId ? Number(data.jobRoleId) : null,
      categoryLevelId: data.categoryLevelId
        ? Number(data.categoryLevelId)
        : null,
      statusId: data.statusId ? Number(data.statusId) : null,
      admissionDate: formatDate(data.admissionDate),
      terminationDate: formatDate(data.terminationDate),
    };
  }
  static toCreateDto(
    form: any,
    personId: number,
    employeeCode: string,
  ): CreateEmployeeDto {
    return {
      personId: personId,
      employeeTypeId: MapperUtil.toNumber(form.employeeTypeId) ?? undefined,
      employeeCode: employeeCode,
      branchId: MapperUtil.toNumber(form.branchId) ?? undefined,
      nif: MapperUtil.toString(form.nif),
      bankId: MapperUtil.toNumber(form.bankId) ?? undefined,
      iban: MapperUtil.toString(form.iban),
      admissionDate: MapperUtil.toIsoDate(form.admissionDate) ?? undefined,
      terminationDate: MapperUtil.toIsoDate(form.terminationDate) ?? undefined,
      observation: `Cadastro via wizard. Código: ${employeeCode}`,
      statusId: MapperUtil.toNumber(form.statusId) ?? undefined,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      companyId: 1,
    };
  }

  static toAssignmentDto(form: any, employeeId: number): CreateAssignmentDto {
    return {
      branchId: MapperUtil.toNumber(form.branchId) ?? undefined,
      employeeId: employeeId,
      jobRoleId: MapperUtil.toNumber(form.jobRoleId) ?? undefined,
      categoryLevelId: MapperUtil.toNumber(form.categoryLevelId) ?? undefined,
      startDate: MapperUtil.toIsoDate(form.admissionDate) ?? undefined,
      endDate: MapperUtil.toIsoDate(form.terminationDate) ?? undefined,
      statusId: MapperUtil.toNumber(form.statusId) ?? undefined,
      companyId: 1,
      observation: `Vínculo de cargo gerado via assistente.`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      deleted: false,
      manager: form.manager,
    };
  }

  static toUpdateDto(form: any, employeeData?: any): UpdateEmployeeDto {
    return {
      id: employeeData?.id,
      personId: employeeData?.personId,
      employeeCode: employeeData?.employeeCode,
      employeeTypeId: MapperUtil.toNumber(form.employeeTypeId) ?? undefined,
      branchId: MapperUtil.toNumber(form.branchId) ?? undefined,
      nif: MapperUtil.toString(form.nif),
      bankId: MapperUtil.toNumber(form.bankId) ?? undefined,
      iban: MapperUtil.toString(form.iban),
      admissionDate: MapperUtil.toIsoDate(form.admissionDate) ?? undefined,
      terminationDate: form.terminationDate
        ? MapperUtil.toIsoDate(form.terminationDate)
        : null,
      statusId: MapperUtil.toNumber(form.statusId) ?? undefined,
      observation: MapperUtil.toString(form.observation),
      createdAt: employeeData?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      companyId: employeeData?.companyId || 1,
    };
  }

  static toAssignmentUpdateDto(
    form: any,
    employeeId: number,
  ): UpdateAssignmentDto {
    return {
      branchId: MapperUtil.toNumber(form.branchId) ?? undefined,
      employeeId: employeeId,
      jobRoleId: MapperUtil.toNumber(form.jobRoleId) ?? undefined,
      categoryLevelId: MapperUtil.toNumber(form.categoryLevelId) ?? undefined,
      startDate: MapperUtil.toIsoDate(form.admissionDate) ?? undefined,
      endDate: form.endDate ? MapperUtil.toIsoDate(form.endDate) : null,
      statusId: MapperUtil.toNumber(form.statusId) ?? undefined,
      updatedAt: new Date().toISOString(),
      manager: form.manager === true || form.manager === 'true',
    };
  }
}
