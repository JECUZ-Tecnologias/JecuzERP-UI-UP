export interface JobPosition {
  id: number;
  title: string;
  grade: number;   // Grau hierárquico (ex: 1 = auxiliar, 5 = gerente)
  level: 'junior' | 'pleno' | 'senior'; // Nível dentro do cargo
}
