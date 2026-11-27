import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, delay } from 'rxjs';
import {
  SalaryStructure, Deduction, MonthlySalary, Payslip, Advance,
  Bonus, Reimbursement, PaymentHistory, PaymentSummary
} from '../models/payment.model';

@Injectable({ providedIn: 'root' })
export class PaymentService {

  constructor() { }

  // ============ RESUMO ============
  getSummary(): Observable<PaymentSummary> {
    const data: PaymentSummary = {
      currentGross: 1150000,
      currentNet: 875000,
      nextPaymentDate: new Date('2026-10-25'),
      ytdGross: 10350000,
      ytdNet: 7875000,
      ytdDeductions: 2475000,
      currency: 'AOA',
      avgMonthlyNet: 875000
    };
    return of(data).pipe(delay(300));
  }

  // ============ ESTRUTURA SALARIAL ============
  getSalaryStructure(): Observable<SalaryStructure> {
    const data: SalaryStructure = {
      baseSalary: 950000,
      mealAllowance: 45000,
      transportAllowance: 55000,
      housingAllowance: 100000,
      otherAllowances: 0,
      grossSalary: 1150000,
      netSalary: 875000,
      currency: 'AOA',
      effectiveFrom: new Date('2026-09-01')
    };
    return of(data).pipe(delay(300));
  }

  getDeductions(): Observable<Deduction[]> {
    const data: Deduction[] = [
      { id: 1, name: 'IRT (Imposto sobre Rendimento)', type: 'tax', amount: 152000, percentage: 13.2, description: 'Retenção na fonte' },
      { id: 2, name: 'Segurança Social', type: 'social', amount: 34500, percentage: 3.0, description: 'Contribuição obrigatória' },
      { id: 3, name: 'Seguro de Saúde', type: 'insurance', amount: 28500, description: 'Plano familiar' },
      { id: 4, name: 'Adiantamento (parcela)', type: 'advance', amount: 60000, description: 'Parcela mensal de adiantamento' },
      { id: 5, name: 'Sindicato', type: 'other', amount: 5000, description: 'Quota sindical' }
    ];
    return of(data).pipe(delay(300));
  }

  getCurrentMonthSalary(): Observable<MonthlySalary> {
    const data: MonthlySalary = {
      month: 'Setembro',
      year: 2026,
      structure: {
        baseSalary: 950000,
        mealAllowance: 45000,
        transportAllowance: 55000,
        housingAllowance: 100000,
        otherAllowances: 0,
        grossSalary: 1150000,
        netSalary: 875000,
        currency: 'AOA',
        effectiveFrom: new Date('2026-09-01')
      },
      deductions: [
        { id: 1, name: 'IRT', type: 'tax', amount: 152000, percentage: 13.2 },
        { id: 2, name: 'Segurança Social', type: 'social', amount: 34500, percentage: 3.0 },
        { id: 3, name: 'Seguro de Saúde', type: 'insurance', amount: 28500 },
        { id: 4, name: 'Adiantamento', type: 'advance', amount: 60000 },
        { id: 5, name: 'Sindicato', type: 'other', amount: 5000 }
      ],
      totalDeductions: 280000,
      netPaid: 870000,
      paymentDate: new Date('2026-09-25'),
      status: 'paid'
    };
    return of(data).pipe(delay(300));
  }

  // ============ RECIBOS ============
  getPayslips(): Observable<Payslip[]> {
    const data: Payslip[] = [
      {
        id: 1, month: 'Setembro', year: 2026,
        issueDate: new Date('2026-09-20'), paymentDate: new Date('2026-09-25'),
        grossSalary: 1150000, totalDeductions: 280000, netSalary: 870000,
        status: 'paid',
        earnings: [
          { code: '001', description: 'Salário Base', amount: 950000 },
          { code: '002', description: 'Subsídio de Alimentação', amount: 45000 },
          { code: '003', description: 'Subsídio de Transporte', amount: 55000 },
          { code: '004', description: 'Subsídio de Habitação', amount: 100000 }
        ],
        deductionsList: [
          { code: 'D01', description: 'IRT', amount: 152000, rate: 13.2 },
          { code: 'D02', description: 'Segurança Social', amount: 34500, rate: 3.0 },
          { code: 'D03', description: 'Seguro de Saúde', amount: 28500 },
          { code: 'D04', description: 'Adiantamento', amount: 60000 },
          { code: 'D05', description: 'Sindicato', amount: 5000 }
        ]
      },
      {
        id: 2, month: 'Agosto', year: 2026,
        issueDate: new Date('2026-08-20'), paymentDate: new Date('2026-08-25'),
        grossSalary: 1150000, totalDeductions: 275000, netSalary: 875000,
        status: 'paid',
        earnings: [
          { code: '001', description: 'Salário Base', amount: 950000 },
          { code: '002', description: 'Subsídio de Alimentação', amount: 45000 },
          { code: '003', description: 'Subsídio de Transporte', amount: 55000 },
          { code: '004', description: 'Subsídio de Habitação', amount: 100000 }
        ],
        deductionsList: [
          { code: 'D01', description: 'IRT', amount: 152000, rate: 13.2 },
          { code: 'D02', description: 'Segurança Social', amount: 34500, rate: 3.0 },
          { code: 'D03', description: 'Seguro de Saúde', amount: 28500 },
          { code: 'D04', description: 'Adiantamento', amount: 55000 },
          { code: 'D05', description: 'Sindicato', amount: 5000 }
        ]
      },
      {
        id: 3, month: 'Julho', year: 2026,
        issueDate: new Date('2026-07-20'), paymentDate: new Date('2026-07-25'),
        grossSalary: 1150000, totalDeductions: 278000, netSalary: 872000,
        status: 'paid',
        earnings: [
          { code: '001', description: 'Salário Base', amount: 950000 },
          { code: '002', description: 'Subsídio de Alimentação', amount: 45000 },
          { code: '003', description: 'Subsídio de Transporte', amount: 55000 },
          { code: '004', description: 'Subsídio de Habitação', amount: 100000 }
        ],
        deductionsList: [
          { code: 'D01', description: 'IRT', amount: 152000, rate: 13.2 },
          { code: 'D02', description: 'Segurança Social', amount: 34500, rate: 3.0 },
          { code: 'D03', description: 'Seguro de Saúde', amount: 28500 },
          { code: 'D04', description: 'Adiantamento', amount: 58000 },
          { code: 'D05', description: 'Sindicato', amount: 5000 }
        ]
      },
      {
        id: 4, month: 'Junho', year: 2026,
        issueDate: new Date('2026-06-20'), paymentDate: new Date('2026-06-25'),
        grossSalary: 1150000, totalDeductions: 280000, netSalary: 870000,
        status: 'paid',
        earnings: [
          { code: '001', description: 'Salário Base', amount: 950000 },
          { code: '002', description: 'Subsídio de Alimentação', amount: 45000 },
          { code: '003', description: 'Subsídio de Transporte', amount: 55000 },
          { code: '004', description: 'Subsídio de Habitação', amount: 100000 }
        ],
        deductionsList: [
          { code: 'D01', description: 'IRT', amount: 152000, rate: 13.2 },
          { code: 'D02', description: 'Segurança Social', amount: 34500, rate: 3.0 },
          { code: 'D03', description: 'Seguro de Saúde', amount: 28500 },
          { code: 'D04', description: 'Adiantamento', amount: 60000 },
          { code: 'D05', description: 'Sindicato', amount: 5000 }
        ]
      },
      {
        id: 5, month: 'Maio', year: 2026,
        issueDate: new Date('2026-05-20'), paymentDate: new Date('2026-05-25'),
        grossSalary: 1150000, totalDeductions: 279000, netSalary: 871000,
        status: 'paid',
        earnings: [
          { code: '001', description: 'Salário Base', amount: 950000 },
          { code: '002', description: 'Subsídio de Alimentação', amount: 45000 },
          { code: '003', description: 'Subsídio de Transporte', amount: 55000 },
          { code: '004', description: 'Subsídio de Habitação', amount: 100000 }
        ],
        deductionsList: [
          { code: 'D01', description: 'IRT', amount: 152000, rate: 13.2 },
          { code: 'D02', description: 'Segurança Social', amount: 34500, rate: 3.0 },
          { code: 'D03', description: 'Seguro de Saúde', amount: 28500 },
          { code: 'D04', description: 'Adiantamento', amount: 59000 },
          { code: 'D05', description: 'Sindicato', amount: 5000 }
        ]
      }
    ];
    return of(data).pipe(delay(300));
  }

  getPayslipById(id: number): Observable<Payslip | undefined> {
    return of(this.getPayslipsData().find(p => p.id === id)).pipe(delay(200));
  }

  private getPayslipsData(): Payslip[] {
    return [
      {
        id: 1, month: 'Setembro', year: 2026,
        issueDate: new Date('2026-09-20'), paymentDate: new Date('2026-09-25'),
        grossSalary: 1150000, totalDeductions: 280000, netSalary: 870000,
        status: 'paid',
        earnings: [
          { code: '001', description: 'Salário Base', amount: 950000 },
          { code: '002', description: 'Subsídio de Alimentação', amount: 45000 },
          { code: '003', description: 'Subsídio de Transporte', amount: 55000 },
          { code: '004', description: 'Subsídio de Habitação', amount: 100000 }
        ],
        deductionsList: [
          { code: 'D01', description: 'IRT', amount: 152000, rate: 13.2 },
          { code: 'D02', description: 'Segurança Social', amount: 34500, rate: 3.0 },
          { code: 'D03', description: 'Seguro de Saúde', amount: 28500 },
          { code: 'D04', description: 'Adiantamento', amount: 60000 },
          { code: 'D05', description: 'Sindicato', amount: 5000 }
        ]
      }
    ];
  }

  // ============ ADIANTAMENTOS ============
  getAdvances(): Observable<Advance[]> {
    const data: Advance[] = [
      {
        id: 1, amount: 300000, netAmount: 300000,
        requestDate: new Date('2026-06-10'), approvalDate: new Date('2026-06-12'),
        paymentDate: new Date('2026-06-15'), installments: 5, paidInstallments: 3,
        remainingAmount: 120000, monthlyDeduction: 60000, status: 'approved',
        reason: 'Despesas médicas familiares', approvedBy: 'Eng.ª Maria Silva'
      },
      {
        id: 2, amount: 200000, netAmount: 200000,
        requestDate: new Date('2026-02-05'), approvalDate: new Date('2026-02-07'),
        paymentDate: new Date('2026-02-10'), installments: 4, paidInstallments: 4,
        remainingAmount: 0, monthlyDeduction: 50000, status: 'paid',
        reason: 'Reparação de automóvel', approvedBy: 'Eng.ª Maria Silva'
      },
      {
        id: 3, amount: 150000, netAmount: 150000,
        requestDate: new Date('2026-09-15'), installments: 3,
        paidInstallments: 0, remainingAmount: 150000, monthlyDeduction: 50000,
        status: 'pending', reason: 'Despesas escolares'
      }
    ];
    return of(data).pipe(delay(300));
  }

  // ============ BONIFICAÇÕES ============
  getBonuses(): Observable<Bonus[]> {
    const data: Bonus[] = [
      { id: 1, type: 'performance', title: 'Bónus de Desempenho 2025', description: 'Reconhecimento pelo desempenho excecional em 2025', amount: 500000, paymentDate: new Date('2026-02-15'), status: 'paid', approvedBy: 'Eng.ª Maria Silva', taxRate: 10, netAmount: 450000 },
      { id: 2, type: 'annual', title: 'Subsídio de Natal 2025', description: 'Subsídio anual de Natal', amount: 950000, paymentDate: new Date('2025-12-20'), status: 'paid', approvedBy: 'RH', taxRate: 8, netAmount: 874000 },
      { id: 3, type: 'project', title: 'Bónus Projeto Migração Cloud', description: 'Conclusão com sucesso do projeto de migração para cloud', amount: 250000, paymentDate: new Date('2026-07-20'), status: 'paid', approvedBy: 'CTO', taxRate: 10, netAmount: 225000 },
      { id: 4, type: 'referral', title: 'Bónus Referral', description: 'Referência de novo colaborador contratado', amount: 100000, paymentDate: new Date('2026-08-10'), status: 'approved', approvedBy: 'RH', taxRate: 10, netAmount: 90000 },
      { id: 5, type: 'spot', title: 'Spot Award — Entrega Crítica', description: 'Reconhecimento por entrega urgente fora de horas', amount: 75000, paymentDate: new Date('2026-09-30'), status: 'pending', taxRate: 10, netAmount: 67500 }
    ];
    return of(data).pipe(delay(300));
  }

  // ============ REEMBOLSOS ============
  getReimbursements(): Observable<Reimbursement[]> {
    const data: Reimbursement[] = [
      { id: 1, type: 'travel', title: 'Deslocação Luanda — Benguela', description: 'Viagem de serviço para reunião com cliente', amount: 85000, requestDate: new Date('2026-09-10'), approvalDate: new Date('2026-09-12'), paymentDate: new Date('2026-09-25'), status: 'paid', receiptAttached: true, approvedBy: 'Eng.ª Maria Silva' },
      { id: 2, type: 'meal', title: 'Almoço com cliente', description: 'Almoço de trabalho com cliente estratégico', amount: 25000, requestDate: new Date('2026-09-18'), status: 'pending', receiptAttached: true },
      { id: 3, type: 'training', title: 'Curso Angular Avançado', description: 'Inscrição em curso externo de certificação', amount: 150000, requestDate: new Date('2026-08-20'), approvalDate: new Date('2026-08-25'), paymentDate: new Date('2026-09-05'), status: 'paid', receiptAttached: true, approvedBy: 'RH' },
      { id: 4, type: 'equipment', title: 'Teclado ergonómico', description: 'Compra de equipamento recomendado pelo médico do trabalho', amount: 45000, requestDate: new Date('2026-09-20'), status: 'pending', receiptAttached: false },
      { id: 5, type: 'medical', title: 'Consulta médica urgente', description: 'Consulta não coberta pelo seguro', amount: 35000, requestDate: new Date('2026-07-15'), approvalDate: new Date('2026-07-18'), paymentDate: new Date('2026-07-25'), status: 'paid', receiptAttached: true, approvedBy: 'RH', notes: 'Reembolsado a 100%' }
    ];
    return of(data).pipe(delay(300));
  }

  // ============ HISTÓRICO ============
  getPaymentHistory(): Observable<PaymentHistory[]> {
    const data: PaymentHistory[] = [
      { id: 1,  month: 'Setembro', year: 2026, grossAmount: 1150000, totalDeductions: 280000, netAmount: 870000,  paymentDate: new Date('2026-09-25'), bankAccount: 'BAI •••• 9012', reference: 'SAL-2026-09-00124', status: 'paid' },
      { id: 2,  month: 'Agosto',   year: 2026, grossAmount: 1150000, totalDeductions: 275000, netAmount: 875000,  paymentDate: new Date('2026-08-25'), bankAccount: 'BAI •••• 9012', reference: 'SAL-2026-08-00124', status: 'paid' },
      { id: 3,  month: 'Julho',    year: 2026, grossAmount: 1150000, totalDeductions: 278000, netAmount: 872000,  paymentDate: new Date('2026-07-25'), bankAccount: 'BAI •••• 9012', reference: 'SAL-2026-07-00124', status: 'paid' },
      { id: 4,  month: 'Junho',    year: 2026, grossAmount: 1150000, totalDeductions: 280000, netAmount: 870000,  paymentDate: new Date('2026-06-25'), bankAccount: 'BAI •••• 9012', reference: 'SAL-2026-06-00124', status: 'paid' },
      { id: 5,  month: 'Maio',     year: 2026, grossAmount: 1150000, totalDeductions: 279000, netAmount: 871000,  paymentDate: new Date('2026-05-25'), bankAccount: 'BAI •••• 9012', reference: 'SAL-2026-05-00124', status: 'paid' },
      { id: 6,  month: 'Abril',    year: 2026, grossAmount: 1150000, totalDeductions: 280000, netAmount: 870000,  paymentDate: new Date('2026-04-25'), bankAccount: 'BAI •••• 9012', reference: 'SAL-2026-04-00124', status: 'paid' },
      { id: 7,  month: 'Março',    year: 2026, grossAmount: 1150000, totalDeductions: 282000, netAmount: 868000,  paymentDate: new Date('2026-03-25'), bankAccount: 'BAI •••• 9012', reference: 'SAL-2026-03-00124', status: 'paid' },
      { id: 8,  month: 'Fevereiro',year: 2026, grossAmount: 1150000, totalDeductions: 268000, netAmount: 882000,  paymentDate: new Date('2026-02-25'), bankAccount: 'BAI •••• 9012', reference: 'SAL-2026-02-00124', status: 'paid' },
      { id: 9,  month: 'Janeiro',  year: 2026, grossAmount: 1100000, totalDeductions: 265000, netAmount: 835000,  paymentDate: new Date('2026-01-25'), bankAccount: 'BAI •••• 9012', reference: 'SAL-2026-01-00124', status: 'paid' },
      { id: 10, month: 'Dezembro', year: 2025, grossAmount: 2050000, totalDeductions: 385000, netAmount: 1665000, paymentDate: new Date('2025-12-20'), bankAccount: 'BAI •••• 9012', reference: 'SAL-2025-12-00124', status: 'paid' }
    ];
    return of(data).pipe(delay(300));
  }

  // ============ AÇÕES ============
  submitAdvanceRequest(payload: { amount: number; installments: number; reason: string }): Observable<{ success: boolean; message: string }> {
    return of({ success: true, message: 'Pedido de adiantamento submetido!' }).pipe(delay(700));
  }

  submitReimbursement(payload: any): Observable<{ success: boolean; message: string }> {
    return of({ success: true, message: 'Pedido de reembolso submetido!' }).pipe(delay(700));
  }
}