import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import {
  CurrentRole, RoleHistoryEntry, Promotion, SalaryEvolution,
  LevelChange, Competence, CareerPlan, InternalVacancy, CareerSummary
} from '../models/career.model';

@Injectable({ providedIn: 'root' })
export class CareerService {

  constructor() { }

  // ============ RESUMO ============
  getSummary(): Observable<CareerSummary> {
    const data: CareerSummary = {
      currentPosition: 'Analista de Sistemas Sénior',
      yearsInCompany: 7.5,
      promotionsCount: 2,
      progressionsCount: 3,
      levelChangesCount: 2,
      salaryGrowthPercent: 68,
      nextReviewDate: new Date('2027-03-01')
    };
    return of(data).pipe(delay(300));
  }

  // ============ POSIÇÃO ATUAL ============
  getCurrentRole(): Observable<CurrentRole> {
    const data: CurrentRole = {
      position: 'Analista de Sistemas Sénior',
      department: 'Tecnologia de Informação',
      level: 'Nível 4',
      grade: 'Senior II',
      manager: 'Eng.ª Maria Silva',
      startDate: new Date('2023-01-15'),
      yearsInRole: 3.7,
      workLocation: 'Sede — Luanda',
      costCenter: 'CC-TI-001',
      responsibilities: [
        'Análise e desenho de arquiteturas de software',
        'Liderança técnica de projetos críticos',
        'Mentoria de programadores juniores',
        'Revisão de código e garantia de qualidade',
        'Interface com stakeholders e product owners'
      ]
    };
    return of(data).pipe(delay(300));
  }

  // ============ HISTÓRICO DE FUNÇÕES ============
  getRoleHistory(): Observable<RoleHistoryEntry[]> {
    const data: RoleHistoryEntry[] = [
      { id: 1, position: 'Analista de Sistemas Sénior', department: 'TI', level: 'Nível 4', startDate: new Date('2023-01-15'), reason: 'promotion', salaryAtTime: 850000, notes: 'Promoção por mérito e avaliação excecional' },
      { id: 2, position: 'Analista de Sistemas',        department: 'TI', level: 'Nível 3', startDate: new Date('2021-06-01'), endDate: new Date('2023-01-14'), reason: 'progression', salaryAtTime: 650000, notes: 'Progressão após certificação SQL Avançado' },
      { id: 3, position: 'Programador Sénior',          department: 'TI', level: 'Nível 3', startDate: new Date('2020-03-15'), endDate: new Date('2021-05-31'), reason: 'lateral', salaryAtTime: 550000, notes: 'Transferência para equipa de análise' },
      { id: 4, position: 'Programador Júnior',          department: 'TI', level: 'Nível 2', startDate: new Date('2019-03-01'), endDate: new Date('2020-03-14'), reason: 'hire', salaryAtTime: 400000 }
    ];
    return of(data).pipe(delay(300));
  }

  // ============ PROMOÇÕES ============
  getPromotions(): Observable<Promotion[]> {
    const data: Promotion[] = [
      { id: 1, type: 'promotion', fromPosition: 'Analista de Sistemas', toPosition: 'Analista de Sistemas Sénior', fromLevel: 'Nível 3', toLevel: 'Nível 4', fromSalary: 650000, toSalary: 850000, effectiveDate: new Date('2023-01-15'), approvedBy: 'Eng.ª Maria Silva', status: 'approved', justification: 'Desempenho excecional e liderança de projeto crítico' },
      { id: 2, type: 'progression', fromPosition: 'Programador Sénior', toPosition: 'Analista de Sistemas', fromLevel: 'Nível 3', toLevel: 'Nível 3', fromSalary: 550000, toSalary: 650000, effectiveDate: new Date('2021-06-01'), approvedBy: 'Eng.ª Maria Silva', status: 'approved', justification: 'Progressão salarial por conclusão de certificação' },
      { id: 3, type: 'adjustment', fromPosition: 'Programador Júnior', toPosition: 'Programador Sénior', fromLevel: 'Nível 2', toLevel: 'Nível 3', fromSalary: 400000, toSalary: 550000, effectiveDate: new Date('2020-03-15'), approvedBy: 'Eng.ª Maria Silva', status: 'approved', justification: 'Progressão após período de avaliação' }
    ];
    return of(data).pipe(delay(300));
  }

  // ============ EVOLUÇÃO SALARIAL ============
  getSalaryEvolution(): Observable<SalaryEvolution[]> {
    const data: SalaryEvolution[] = [
      { year: 2026, month: 'Setembro', baseSalary: 950000, totalCompensation: 1150000, variation: 4.5, event: 'Ajuste anual por inflação' },
      { year: 2026, month: 'Março',    baseSalary: 910000, totalCompensation: 1090000, variation: 3.2, event: 'Avaliação de desempenho' },
      { year: 2025, month: 'Setembro', baseSalary: 880000, totalCompensation: 1040000, variation: 3.5, event: 'Ajuste anual' },
      { year: 2025, month: 'Março',    baseSalary: 850000, totalCompensation: 1000000, variation: 0,   event: '—' },
      { year: 2024, month: 'Setembro', baseSalary: 850000, totalCompensation: 990000,  variation: 4.8, event: 'Ajuste anual' },
      { year: 2023, month: 'Janeiro',  baseSalary: 850000, totalCompensation: 950000,  variation: 30.8, event: 'Promoção a Sénior' },
      { year: 2022, month: 'Setembro', baseSalary: 650000, totalCompensation: 750000,  variation: 5.2, event: 'Ajuste anual' },
      { year: 2021, month: 'Junho',    baseSalary: 650000, totalCompensation: 730000,  variation: 18.2, event: 'Progressão de carreira' }
    ];
    return of(data).pipe(delay(300));
  }

  // ============ MUDANÇAS DE NÍVEL ============
  getLevelChanges(): Observable<LevelChange[]> {
    const data: LevelChange[] = [
      { id: 1, date: new Date('2023-01-15'), fromLevel: 'Nível 3', toLevel: 'Nível 4', fromGrade: 'Mid II',     toGrade: 'Senior I',   reason: 'Promoção por mérito', approvedBy: 'Eng.ª Maria Silva' },
      { id: 2, date: new Date('2021-06-01'), fromLevel: 'Nível 3', toLevel: 'Nível 3', fromGrade: 'Mid I',      toGrade: 'Mid II',     reason: 'Progressão salarial', approvedBy: 'Eng.ª Maria Silva' },
      { id: 3, date: new Date('2020-03-15'), fromLevel: 'Nível 2', toLevel: 'Nível 3', fromGrade: 'Junior III', toGrade: 'Junior IV',  reason: 'Conclusão de período de avaliação', approvedBy: 'Eng.ª Maria Silva' }
    ];
    return of(data).pipe(delay(300));
  }

  // ============ COMPETÊNCIAS ============
  getCompetences(): Observable<Competence[]> {
    const data: Competence[] = [
      { id: 1, name: 'Angular / TypeScript',       category: 'technical',  requiredLevel: 'expert',       currentLevel: 'advanced',     gap: true,  description: 'Desenvolvimento de aplicações empresariais modernas' },
      { id: 2, name: 'Arquitetura de Software',    category: 'technical',  requiredLevel: 'advanced',     currentLevel: 'advanced',     gap: false, description: 'Desenho de sistemas escaláveis e resilientes' },
      { id: 3, name: 'SQL e Bases de Dados',       category: 'technical',  requiredLevel: 'advanced',     currentLevel: 'expert',       gap: false, description: 'Modelação, otimização e gestão de dados' },
      { id: 4, name: 'Liderança de Equipas',       category: 'leadership', requiredLevel: 'advanced',     currentLevel: 'intermediate', gap: true,  description: 'Gestão e desenvolvimento de equipas técnicas' },
      { id: 5, name: 'Comunicação Executiva',      category: 'behavioral', requiredLevel: 'advanced',     currentLevel: 'intermediate', gap: true,  description: 'Comunicação com stakeholders seniores' },
      { id: 6, name: 'Inglês Técnico',             category: 'behavioral', requiredLevel: 'advanced',     currentLevel: 'intermediate', gap: true,  description: 'Comunicação em contexto internacional' },
      { id: 7, name: 'DevOps / CI-CD',             category: 'technical',  requiredLevel: 'intermediate', currentLevel: 'basic',        gap: true,  description: 'Automação de pipelines e deployment' },
      { id: 8, name: 'Gestão de Projetos Ágil',    category: 'leadership', requiredLevel: 'intermediate', currentLevel: 'advanced',     gap: false, description: 'Metodologias ágeis e facilitação de cerimónias' },
      { id: 9, name: 'Cloud (AWS / Azure)',        category: 'digital',    requiredLevel: 'intermediate', currentLevel: 'basic',        gap: true,  description: 'Serviços cloud e arquiteturas distribuídas' },
      { id: 10, name: 'Mentoria e Coaching',       category: 'leadership', requiredLevel: 'intermediate', currentLevel: 'intermediate', gap: false, description: 'Acompanhamento e desenvolvimento de colegas' }
    ];
    return of(data).pipe(delay(300));
  }

  // ============ PLANO DE CARREIRA ============
  getCareerPlan(): Observable<CareerPlan> {
    const data: CareerPlan = {
      id: 1,
      targetPosition: 'Tech Lead — Backend',
      targetDate: new Date('2027-12-31'),
      progressPercent: 42,
      mentor: 'Eng.ª Maria Silva',
      strengths: 'Forte base técnica, autonomia, boa capacidade analítica e comunicação com a equipa técnica.',
      gaps: 'Liderança formal de equipas, comunicação executiva, inglês técnico avançado, experiência em cloud.',
      actions: [
        { id: 1, title: 'Certificação Angular Avançado',  description: 'Obter certificação oficial reconhecida',   deadline: new Date('2026-12-31'), status: 'in-progress', category: 'certification' },
        { id: 2, title: 'Formação em Liderança',          description: 'Curso de liderança de equipas técnicas',   deadline: new Date('2026-11-30'), status: 'completed',   category: 'training' },
        { id: 3, title: 'Inglês Técnico B2',              description: 'Atingir nível B2 em inglês técnico',       deadline: new Date('2027-03-31'), status: 'in-progress', category: 'training' },
        { id: 4, title: 'Mentoria de 2 juniores',         description: 'Acompanhar juniores durante 6 meses',      deadline: new Date('2027-06-30'), status: 'in-progress', category: 'mentoring' },
        { id: 5, title: 'Liderar projeto estratégico',    description: 'Assumir liderança técnica de 1 projeto',   deadline: new Date('2027-09-30'), status: 'pending',     category: 'project' },
        { id: 6, title: 'Formação Cloud AWS',             description: 'Certificação AWS Solutions Architect',     deadline: new Date('2027-08-31'), status: 'pending',     category: 'certification' }
      ]
    };
    return of(data).pipe(delay(300));
  }

  // ============ VAGAS INTERNAS ============
  getInternalVacancies(): Observable<InternalVacancy[]> {
    const data: InternalVacancy[] = [
      { id: 1, title: 'Tech Lead — Backend', department: 'TI', level: 'Nível 5', location: 'Luanda', salaryRange: '1.200.000 — 1.500.000 Kz', contractType: 'Sem termo', postedDate: new Date('2026-09-15'), closingDate: new Date('2026-10-30'), status: 'open', matchPercent: 78, applicants: 4, isApplied: false, description: 'Liderança técnica de equipa de backend com foco em arquitetura de sistemas distribuídos.', requirements: ['7+ anos em desenvolvimento backend', 'Experiência com Node.js/Java/Python', 'Experiência em cloud AWS/Azure', 'Liderança de equipas técnicas', 'Inglês fluente'] },
      { id: 2, title: 'Arquiteto de Software', department: 'TI', level: 'Nível 5', location: 'Luanda', salaryRange: '1.300.000 — 1.700.000 Kz', contractType: 'Sem termo', postedDate: new Date('2026-09-20'), closingDate: new Date('2026-11-05'), status: 'open', matchPercent: 62, applicants: 2, isApplied: true, description: 'Desenho de arquiteturas empresariais escaláveis para produtos core da empresa.', requirements: ['Experiência em design de sistemas', 'Conhecimento de padrões de arquitetura', 'Experiência multi-cloud', 'Mentoria técnica de equipas'] },
      { id: 3, title: 'Engineering Manager', department: 'TI', level: 'Nível 5', location: 'Luanda', salaryRange: '1.400.000 — 1.800.000 Kz', contractType: 'Sem termo', postedDate: new Date('2026-09-25'), closingDate: new Date('2026-11-10'), status: 'open', matchPercent: 55, applicants: 6, isApplied: false, description: 'Gestão de engenharia com foco em pessoas, processos e entrega técnica.', requirements: ['Experiência em gestão de equipas', 'Boa comunicação executiva', 'Inglês avançado', 'Visão estratégica de produto'] },
      { id: 4, title: 'Data Engineer Sénior', department: 'Dados', level: 'Nível 4', location: 'Luanda', salaryRange: '900.000 — 1.200.000 Kz', contractType: 'Sem termo', postedDate: new Date('2026-09-10'), closingDate: new Date('2026-10-15'), status: 'open', matchPercent: 45, applicants: 8, isApplied: false, description: 'Desenvolvimento de pipelines de dados e suporte à equipa de analytics.', requirements: ['Experiência com ETL', 'Python + SQL', 'Spark / Airflow', 'Bases de dados analíticas'] }
    ];
    return of(data).pipe(delay(300));
  }

  // ============ AÇÕES ============
  applyToVacancy(vacancyId: number): Observable<{ success: boolean; message: string }> {
    return of({ success: true, message: 'Candidatura submetida com sucesso!' }).pipe(delay(700));
  }

  withdrawApplication(vacancyId: number): Observable<{ success: boolean; message: string }> {
    return of({ success: true, message: 'Candidatura retirada.' }).pipe(delay(500));
  }
}