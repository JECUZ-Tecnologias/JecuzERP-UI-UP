export interface Employee {
  // Identificação
  id: number;                  // obrigatório
  fullName: string;           // obrigatório

  // Dados profissionais
  department_id?: number;
  enterprise_id?: number;
  position_id?: number;
  position?: string;           // nome do cargo (pode vir do backend)
  manager_id?: number;
  grade_id?: number;
  level_id?: number;
  salaryStructure_id: number;

  // Informações adicionais
  jobTitle?: string;
  address?: string;

  // Local de trabalho principal
  workLocation_id?: number;

  // Local de trabalho por dia da semana
  mondayWorkLocation?: number;
  tuesdayWorkLocation?: number;
  wednesdayWorkLocation?: number;
  thursdayWorkLocation?: number;
  fridayWorkLocation?: number;
  saturdayWorkLocation?: number;
  sundayWorkLocation?: number;
}

// Filtros (apenas os campos mais comuns para busca)
export interface EmployeeFilters {
  page?: number;
  size?: number;
  full_name?: string;
  department_id?: number;
  enterprise_id?: number;
  position_id?: number;
  workLocation_id?: number;
}

// Resposta paginada (igual)
export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}