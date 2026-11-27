export interface CreateExperienceDto {
  personId: number;
  companyName: string;
  cityId: number; // Adicionado para manter consistência com seu model
  roleDescription: string;
  startDate: string; // Obrigatório, conforme model
  endDate?: string | null; // Opcional ou null, conforme model
  companyId: number;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  uuid: string;
}
