export interface VacationModel {
  id?: number | string;
  startDate: string;
  endDate: string;
  businessDays: number;
  vacationStatusId: number | string;
  requestDate: string;
  companyId: number | string;
  createdAt?: string;
  updatedAt?: string;
}
