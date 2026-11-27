import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { IrtBracket } from '../models/irt-bracket.model';
import { Deduction, PayrollProcessing } from '../models/payroll-processing.model';

@Injectable({ providedIn: 'root' })
export class PayrollCalculationService {

  private irtBrackets: IrtBracket[] = [
    { min: 0, max: 70000, parcelaFixa: 0, taxa: 0, excesso: 0 },
    { min: 70001, max: 100000, parcelaFixa: 3000, taxa: 0.10, excesso: 70000 },
    { min: 100001, max: 150000, parcelaFixa: 6000, taxa: 0.1305, excesso: 100000 },
    { min: 150001, max: 200000, parcelaFixa: 12500, taxa: 0.16, excesso: 150000 },
    { min: 200001, max: 300000, parcelaFixa: 31250, taxa: 0.18, excesso: 200000 },
    { min: 300001, max: 500000, parcelaFixa: 49250, taxa: 0.19, excesso: 300000 },
    { min: 500001, max: 1000000, parcelaFixa: 97250, taxa: 0.20, excesso: 500000 },
    { min: 1000001, max: 1500000, parcelaFixa: 107250, taxa: 0.21, excesso: 1000000 },
    { min: 1500001, max: 2000000, parcelaFixa: 292000, taxa: 0.22, excesso: 1500000 },
    { min: 2000001, max: 2500000, parcelaFixa: 402250, taxa: 0.23, excesso: 2000000 },
    { min: 2500001, max: 5000000, parcelaFixa: 517250, taxa: 0.24, excesso: 2500000 },
    { min: 5000001, max: 10000000, parcelaFixa: 1117250, taxa: 0.245, excesso: 5000000 },
    { min: 10000001, max: undefined, parcelaFixa: 2342250, taxa: 0.25, excesso: 10000000 }
  ];

  calcular(
    colaborador: string,
    base: number,
    subsidios: number,
    deducoesFacultativas: Deduction[]
  ): Observable<PayrollProcessing> {
    const bruto = base + subsidios;
    const inssTrabalhador = bruto * 0.03;
    const inssEmpresa = bruto * 0.08;
    const materiaColetavel = bruto - inssTrabalhador;
    const irt = this.calcularIRT(materiaColetavel);

    const totalFacultativas = deducoesFacultativas.reduce((acc, d) => acc + d.valor, 0);
    const liquido = bruto - inssTrabalhador - irt - totalFacultativas;

    const totalInss = inssTrabalhador + inssEmpresa;
    const totalEncargos = bruto + inssEmpresa;
    const totalPagoEmpresa = bruto + inssTrabalhador + inssEmpresa;

    return of({
      id: undefined,
      colaborador,
      base,
      subsidios,
      deducoesFacultativas,
      bruto,
      inssTrabalhador,
      inssEmpresa,
      irt,
      liquido,
      totalInss,
      totalEncargos,
      totalPagoEmpresa
    });
  }

  private calcularIRT(materia: number): number {
    const bracket = this.irtBrackets.find(b =>
      materia >= b.min && (b.max === undefined || materia <= b.max)
    );
    if (!bracket) return 0;
    const remanescente = materia - bracket.excesso;
    return bracket.parcelaFixa + remanescente * bracket.taxa;
  }
}
