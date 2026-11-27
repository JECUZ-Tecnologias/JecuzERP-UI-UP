export interface ExperienceModel {
  id?: number | string;
  personId: number | string;
  companyName: string;
  cityId: number | string;
  roleDescription: string;
  startDate: string; // ISO Date string
  endDate?: string | null; // ISO Date string
  createdAt?: string;
  updatedAt?: string;
  companyId: number | string;
  isDeleted: boolean;
  deletedAt?: string | null;
  uuid: string;
}