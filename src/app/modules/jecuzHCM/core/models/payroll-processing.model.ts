export interface PayrollProcessing {
  id?: number;
  colaborador: string;
  base: number;
  subsidios: number;
  deducoesFacultativas: Deduction[];
  bruto: number;
  inssTrabalhador: number;
  inssEmpresa: number;
  irt: number;
  liquido: number;
  totalInss: number;
  totalEncargos: number;
  totalPagoEmpresa: number;
}

export interface Deduction {
  tipo: string;
  valor: number;
}
