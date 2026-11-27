export interface UpdateExperienceDto {
  id?: number;
  personId?: number;
  companyName: string;
  cityId: number;
  roleDescription: string;
  startDate: string;
  endDate?: string | null;
  createdAt?: string;
  updatedAt: string;
  companyId: number;
  isDeleted: boolean;
  deletedAt?: string | null;
  uuid: string;
}
