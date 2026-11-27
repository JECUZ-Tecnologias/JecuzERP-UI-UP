export interface SalaryStructure {
  id: number;
  type: 'Intervalo' | 'Nível' | 'Competência' | 'Mercado';
  min?: number;
  mid?: number;
  max?: number;
  gradeLevel?: string;
  competencyLevel?: string;
  marketReference?: string;
}
