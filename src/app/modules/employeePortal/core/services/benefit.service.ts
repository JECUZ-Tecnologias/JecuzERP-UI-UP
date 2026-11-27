import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, delay } from 'rxjs';
import { MyBenefit, AvailableBenefit, BenefitHistoryEntry, BenefitsSummary } from '../models/benefit.model';

@Injectable({ providedIn: 'root' })
export class BenefitService {

  private available$ = new BehaviorSubject<AvailableBenefit[]>([]);

  constructor() { }

  // ============ RESUMO ============
  getSummary(): Observable<BenefitsSummary> {
    const data: BenefitsSummary = {
      totalActive: 4,
      monthlyDeductions: 73500,
      companyContribution: 245000,
      availableToEnroll: 5,
      nextReview: new Date('2027-01-15')
    };
    return of(data).pipe(delay(300));
  }

  // ============ MEUS BENEFÍCIOS ============
  getMyBenefits(): Observable<MyBenefit[]> {
    const data: MyBenefit[] = [
      {
        id: 1, benefitId: 1,
        name: 'Seguro de Saúde Familiar',
        provider: 'BAI Seguros',
        type: 'health',
        status: 'active',
        enrollmentDate: new Date('2024-01-15'),
        startDate: new Date('2024-02-01'),
        monthlyDeduction: 28500,
        companyContribution: 85000,
        coverage: 'Consultas, exames, internamento e cirurgias',
        policyNumber: 'SAUDE-2024-00124',
        beneficiaries: [
          { name: 'João Manuel Ferreira', relationship: 'Titular', coveragePercent: 100 },
          { name: 'Carla Maria Silva',    relationship: 'Cônjuge',  coveragePercent: 100, birthDate: new Date('1992-11-03') },
          { name: 'Ana Sofia Ferreira',   relationship: 'Filha',    coveragePercent: 100, birthDate: new Date('2015-08-22') },
          { name: 'Miguel André Ferreira', relationship: 'Filho',   coveragePercent: 100, birthDate: new Date('2019-02-14') }
        ]
      },
      {
        id: 2, benefitId: 2,
        name: 'Seguro de Vida',
        provider: 'Seguradora Angola',
        type: 'life-insurance',
        status: 'active',
        enrollmentDate: new Date('2019-03-01'),
        startDate: new Date('2019-03-01'),
        monthlyDeduction: 15000,
        companyContribution: 60000,
        coverage: 'Cobertura de 4x salário anual em caso de invalidez ou morte',
        policyNumber: 'VIDA-2019-00124',
        beneficiaries: [
          { name: 'Carla Maria Silva', relationship: 'Cônjuge', coveragePercent: 70 },
          { name: 'Ana Sofia Ferreira', relationship: 'Filha', coveragePercent: 15, birthDate: new Date('2015-08-22') },
          { name: 'Miguel André Ferreira', relationship: 'Filho', coveragePercent: 15, birthDate: new Date('2019-02-14') }
        ]
      },
      {
        id: 3, benefitId: 3,
        name: 'Subsídio de Alimentação',
        provider: 'Jecuz Tecnologias',
        type: 'meal',
        status: 'active',
        enrollmentDate: new Date('2019-03-01'),
        startDate: new Date('2019-03-01'),
        monthlyDeduction: 0,
        companyContribution: 45000,
        coverage: 'Cartão refeição mensal (22 dias úteis)'
      },
      {
        id: 4, benefitId: 4,
        name: 'Subsídio de Transporte',
        provider: 'Jecuz Tecnologias',
        type: 'transport',
        status: 'active',
        enrollmentDate: new Date('2019-03-01'),
        startDate: new Date('2019-03-01'),
        monthlyDeduction: 0,
        companyContribution: 55000,
        coverage: 'Compensação de deslocações casa-trabalho'
      },
      {
        id: 5, benefitId: 9,
        name: 'Plano de Reforma Complementar',
        provider: 'BAI Seguros',
        type: 'retirement',
        status: 'pending',
        enrollmentDate: new Date('2026-09-25'),
        startDate: new Date('2026-11-01'),
        monthlyDeduction: 50000,
        companyContribution: 50000,
        coverage: 'Fundo de pensões complementar com contribuição igualada pela empresa'
      }
    ];
    return of(data).pipe(delay(300));
  }

  // ============ DISPONÍVEIS ============
  getAvailableBenefits(): Observable<AvailableBenefit[]> {
    const data: AvailableBenefit[] = [
      {
        id: 5, name: 'Subsídio de Habitação',
        provider: 'Jecuz Tecnologias',
        type: 'housing',
        description: 'Apoio mensal para custos de arrendamento ou crédito habitação.',
        coverage: 'Até 100.000 Kz/mês',
        frequency: 'monthly',
        employeeContribution: 0,
        companyContribution: 100000,
        requirements: ['Contrato sem termo', 'Mínimo 12 meses na empresa'],
        documents: ['Contrato de arrendamento ou comprovativo de crédito'],
        eligibilityMonths: 12,
        isEnrolled: false, isEligible: true, popular: true,
        icon: 'fa-home', color: '#0b3ba3'
      },
      {
        id: 6, name: 'Plano de Formação Contínua',
        provider: 'Jecuz Academy',
        type: 'education',
        description: 'Orçamento anual para formações externas, certificações e cursos.',
        coverage: 'Até 500.000 Kz/ano',
        frequency: 'annual',
        employeeContribution: 0,
        companyContribution: 500000,
        requirements: ['Aprovação do gestor', 'Foco em desenvolvimento profissional'],
        documents: ['Proposta de formação', 'Fatura do fornecedor'],
        eligibilityMonths: 6,
        isEnrolled: false, isEligible: true,
        icon: 'fa-graduation-cap', color: '#7c3aed'
      },
      {
        id: 7, name: 'Wellness — Ginásio',
        provider: 'Fitness Luanda',
        type: 'wellness',
        description: 'Subsídio para inscrição em ginásio e atividades físicas.',
        coverage: 'Até 35.000 Kz/mês',
        frequency: 'monthly',
        employeeContribution: 10000,
        companyContribution: 25000,
        requirements: ['Todos os colaboradores ativos'],
        documents: ['Comprovativo de inscrição'],
        eligibilityMonths: 3,
        isEnrolled: false, isEligible: true, popular: true,
        icon: 'fa-dumbbell', color: '#16a34a'
      },
      {
        id: 8, name: 'Seguro Dentário',
        provider: 'BAI Seguros',
        type: 'dental',
        description: 'Cobertura para consultas, tratamentos e próteses dentárias.',
        coverage: '80% de cobertura, até 300.000 Kz/ano',
        frequency: 'monthly',
        employeeContribution: 8000,
        companyContribution: 15000,
        requirements: ['Colaborador com contrato ativo'],
        documents: ['Preenchimento do formulário de adesão'],
        eligibilityMonths: 6,
        isEnrolled: false, isEligible: true,
        icon: 'fa-tooth', color: '#0891b2'
      },
      {
        id: 9, name: 'Plano de Reforma Complementar',
        provider: 'BAI Seguros',
        type: 'retirement',
        description: 'Fundo de pensões com contribuição igualada pela empresa.',
        coverage: 'Contribuição mensal igualada até 100.000 Kz',
        frequency: 'monthly',
        employeeContribution: 50000,
        companyContribution: 50000,
        requirements: ['Mínimo 12 meses de antiguidade'],
        documents: ['Formulário de adesão'],
        eligibilityMonths: 12,
        isEnrolled: true, isEligible: true,
        icon: 'fa-piggy-bank', color: '#ea580c'
      },
      {
        id: 10, name: 'Apoio à Educação dos Filhos',
        provider: 'Jecuz Tecnologias',
        type: 'education',
        description: 'Apoio financeiro para propinas escolares dos filhos até aos 25 anos.',
        coverage: 'Até 150.000 Kz/trimestre por filho',
        frequency: 'monthly',
        employeeContribution: 0,
        companyContribution: 50000,
        requirements: ['Filhos até 25 anos', 'Comprovativo de matrícula'],
        documents: ['Comprovativo de matrícula', 'Fatura da escola'],
        eligibilityMonths: 12,
        isEnrolled: false, isEligible: false,
        icon: 'fa-book-reader', color: '#db2777'
      },
      {
        id: 11, name: 'Seguro de Acidentes Pessoais',
        provider: 'Seguradora Angola',
        type: 'life-insurance',
        description: 'Cobertura adicional para acidentes fora do local de trabalho.',
        coverage: 'Até 5.000.000 Kz em caso de invalidez permanente',
        frequency: 'monthly',
        employeeContribution: 12000,
        companyContribution: 18000,
        requirements: ['Todos os colaboradores'],
        documents: ['Formulário de adesão'],
        eligibilityMonths: 1,
        isEnrolled: false, isEligible: true,
        icon: 'fa-shield-alt', color: '#dc2626'
      }
    ];
    this.available$.next(data);
    return of(data).pipe(delay(300));
  }

  // ============ HISTÓRICO ============
  getHistory(): Observable<BenefitHistoryEntry[]> {
    const data: BenefitHistoryEntry[] = [
      { id: 1, benefitId: 9, benefitName: 'Plano de Reforma Complementar', benefitType: 'retirement', action: 'enrolled',   date: new Date('2026-09-25'), newValue: 'Contribuição: 50.000 Kz/mês', reason: 'Adesão voluntária ao plano', performedBy: 'João Ferreira' },
      { id: 2, benefitId: 1, benefitName: 'Seguro de Saúde Familiar',      benefitType: 'health',     action: 'modified',   date: new Date('2026-03-10'), previousValue: '3 beneficiários', newValue: '4 beneficiários', reason: 'Inclusão de novo dependente', performedBy: 'RH' },
      { id: 3, benefitId: 1, benefitName: 'Seguro de Saúde Familiar',      benefitType: 'health',     action: 'modified',   date: new Date('2025-07-05'), previousValue: 'Cobertura base', newValue: 'Cobertura premium', reason: 'Upgrade de plano solicitado pelo colaborador', performedBy: 'RH' },
      { id: 4, benefitId: 7, benefitName: 'Wellness — Ginásio',            benefitType: 'wellness',   action: 'cancelled',  date: new Date('2025-02-01'), previousValue: '35.000 Kz/mês', reason: 'Cancelamento por falta de utilização', performedBy: 'João Ferreira' },
      { id: 5, benefitId: 7, benefitName: 'Wellness — Ginásio',            benefitType: 'wellness',   action: 'enrolled',   date: new Date('2024-08-15'), newValue: '35.000 Kz/mês', performedBy: 'João Ferreira' },
      { id: 6, benefitId: 1, benefitName: 'Seguro de Saúde Familiar',      benefitType: 'health',     action: 'enrolled',   date: new Date('2024-01-15'), newValue: 'Plano familiar', reason: 'Adesão inicial', performedBy: 'RH' },
      { id: 7, benefitId: 4, benefitName: 'Subsídio de Transporte',        benefitType: 'transport',  action: 'modified',   date: new Date('2023-09-01'), previousValue: '45.000 Kz/mês', newValue: '55.000 Kz/mês', reason: 'Atualização anual por inflação', performedBy: 'RH' },
      { id: 8, benefitId: 2, benefitName: 'Seguro de Vida',                benefitType: 'life-insurance', action: 'modified', date: new Date('2023-01-20'), previousValue: 'Cobertura 3x', newValue: 'Cobertura 4x', reason: 'Ajuste após promoção', performedBy: 'RH' },
      { id: 9, benefitId: 3, benefitName: 'Subsídio de Alimentação',       benefitType: 'meal',       action: 'enrolled',   date: new Date('2019-03-01'), newValue: 'Cartão refeição', performedBy: 'RH' },
      { id: 10, benefitId: 4, benefitName: 'Subsídio de Transporte',       benefitType: 'transport',  action: 'enrolled',   date: new Date('2019-03-01'), newValue: '45.000 Kz/mês', performedBy: 'RH' }
    ];
    return of(data).pipe(delay(300));
  }

  // ============ AÇÕES ============
  enrollInBenefit(benefitId: number): Observable<{ success: boolean; message: string }> {
    const current = this.available$.value.map(b => b.id === benefitId ? { ...b, isEnrolled: true } : b);
    this.available$.next(current);
    return of({ success: true, message: 'Adesão solicitada com sucesso!' }).pipe(delay(700));
  }

  cancelBenefit(benefitId: number): Observable<{ success: boolean; message: string }> {
    return of({ success: true, message: 'Cancelamento registado. Será processado no próximo ciclo.' }).pipe(delay(600));
  }
}