import { CreateContractDto } from '@core/dto/contract/create-contract.dto';
import { UpdateContractDto } from '@core/dto/contract/update-contract.dto';
import { MapperUtil } from '@core/shared/utils/mapper.util';

export class ContractMapper {
  static toContractForm(formValues: any): any {
    const formatDateForHTML = (dateString: string | null | undefined) => {
      if (!dateString) return null;
      if (dateString.includes('T')) {
        return dateString.split('T')[0];
      }
      return dateString.substring(0, 10);
    };
    return {
      ...formValues,
      categoryLevelId: MapperUtil.toNumber(formValues.categoryLevelId) ?? 0,
      baseSalary: MapperUtil.toNumber(formValues.baseSalary) ?? 0,
      daysOfWork: MapperUtil.toNumber(formValues.daysOfWork) ?? 0,
      vacationDays: MapperUtil.toNumber(formValues.vacationDays) ?? 0,
      contractTypeId: MapperUtil.toNumber(formValues.contractTypeId) ?? 0,
      startDate: formatDateForHTML(formValues.startDate),
      endDate: formatDateForHTML(formValues.endDate),
      renewalTypeId: MapperUtil.toNumber(formValues.renewalTypeId) ?? 0,
      companyId: 1,
    };
  }
  static toCreateDto(form: any, employeeId: number): CreateContractDto {
    return {
      employeeId: employeeId,
      categoryLevelId: MapperUtil.toNumber(form.categoryLevelId) ?? 0,
      baseSalary: MapperUtil.toNumber(form.baseSalary) ?? 0,
      daysOfWork: MapperUtil.toNumber(form.daysOfWork) ?? 0,
      vacationDays: MapperUtil.toNumber(form.vacationDays) ?? 0,
      contractTypeId: MapperUtil.toNumber(form.contractTypeId) ?? 0,
      startDate:
        MapperUtil.toIsoDate(form.startDate) ?? new Date().toISOString(),
      endDate: MapperUtil.toIsoDate(form.endDate),
      renewalTypeId: MapperUtil.toNumber(form.renewalTypeId) ?? 0,
      companyId: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }

  static toUpdateDto(form: any, contractData?: any): UpdateContractDto {
    return {
      id: contractData?.id ?? undefined,
      employeeId: contractData?.employeeId ?? undefined,
      categoryLevelId: MapperUtil.toNumber(form.categoryLevelId) ?? 0,
      baseSalary: MapperUtil.toNumber(form.baseSalary) ?? 0,
      daysOfWork: MapperUtil.toNumber(form.daysOfWork) ?? 0,
      vacationDays: MapperUtil.toNumber(form.vacationDays) ?? 0,
      contractTypeId: MapperUtil.toNumber(form.contractTypeId) ?? 0,
      startDate:
        MapperUtil.toIsoDate(form.startDate) ?? new Date().toISOString(),
      endDate: MapperUtil.toIsoDate(form.endDate),
      renewalTypeId: MapperUtil.toNumber(form.renewalTypeId) ?? 0,
      companyId: contractData?.companyId || 1,
      updatedAt: new Date().toISOString(),
    };
  }
}
