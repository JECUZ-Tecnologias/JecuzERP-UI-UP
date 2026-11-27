import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, delay } from 'rxjs';
import { map } from 'rxjs/operators';
import { Evaluation, EvaluationSummary, Objective, ObjectivesSummary } from '../models/evaluation.model';

@Injectable({ providedIn: 'root' })
export class EvaluationService {

  private objectives$ = new BehaviorSubject<Objective[]>([
    {
      id: 1, title: 'Reduzir tempo de resposta da API em 30%',
      description: 'Otimizar endpoints críticos e implementar caching para reduzir latência.',
      category: 'business', priority: 'high', status: 'in-progress', progressPercent: 65,
      startDate: new Date('2026-07-01'), targetDate: new Date('2026-12-31'),
      weight: 25, owner: 'João Ferreira', stakeholders: ['Eng.ª Maria Silva', 'Equipa Backend'],
      alignment: 'Objetivo estratégico: Excelência Técnica 2026',
      keyResults: [
        { id: 1, description: 'Implementar cache Redis', target: '100% endpoints críticos', current: '70%', progressPercent: 70, status: 'on-track' },
        { id: 2, description: 'Reduzir p95 para < 200ms', target: '< 200ms', current: '280ms', progressPercent: 55, status: 'at-risk' },
        { id: 3, description: 'Documentação atualizada', target: '100%', current: '100%', progressPercent: 100, status: 'completed' }
      ]
    },
    {
      id: 2, title: 'Liderar migração para microserviços',
      description: 'Coordenar a migração do monolito para arquitetura de microserviços.',
      category: 'strategic', priority: 'critical', status: 'in-progress', progressPercent: 42,
      startDate: new Date('2026-06-01'), targetDate: new Date('2027-06-30'),
      weight: 35, owner: 'João Ferreira', stakeholders: ['CTO', 'Equipa Arquitetura'],
      alignment: 'Objetivo estratégico: Modernização Tecnológica',
      keyResults: [
        { id: 4, description: 'Migrar módulo de pagamentos', target: 'Concluído', current: 'Em curso', progressPercent: 60, status: 'on-track' },
        { id: 5, description: 'Setup CI/CD para 5 serviços', target: '5 serviços', current: '2 serviços', progressPercent: 40, status: 'on-track' },
        { id: 6, description: 'Zero downtime na migração', target: '100%', current: '100%', progressPercent: 100, status: 'completed' }
      ]
    },
    {
      id: 3, title: 'Mentoria de 2 programadores juniores',
      description: 'Acompanhar e desenvolver 2 juniores durante 6 meses com plano estruturado.',
      category: 'team', priority: 'medium', status: 'in-progress', progressPercent: 55,
      startDate: new Date('2026-07-15'), targetDate: new Date('2027-01-15'),
      weight: 15, owner: 'João Ferreira', stakeholders: ['Eng.ª Maria Silva'],
      alignment: 'Objetivo RH: Desenvolvimento de Talentos',
      keyResults: [
        { id: 7, description: 'Sessões semanais de code review', target: '24 sessões', current: '14 sessões', progressPercent: 58, status: 'on-track' },
        { id: 8, description: 'Ambos promovidos a Mid', target: '2 promoções', current: 'Em avaliação', progressPercent: 50, status: 'on-track' }
      ]
    },
    {
      id: 4, title: 'Certificação Angular Avançado',
      description: 'Obter certificação oficial Google/Angular nível avançado.',
      category: 'personal', priority: 'medium', status: 'in-progress', progressPercent: 70,
      startDate: new Date('2026-08-01'), targetDate: new Date('2026-12-31'),
      weight: 15, owner: 'João Ferreira', stakeholders: ['RH'],
      alignment: 'Plano de Desenvolvimento Individual',
      keyResults: [
        { id: 9, description: 'Completar curso online', target: '40h', current: '28h', progressPercent: 70, status: 'on-track' },
        { id: 10, description: 'Exame final aprovado', target: '> 80%', current: '—', progressPercent: 0, status: 'on-track' }
      ]
    },
    {
      id: 5, title: 'Publicar 3 artigos técnicos',
      description: 'Partilhar conhecimento através de artigos no blog da empresa.',
      category: 'personal', priority: 'low', status: 'at-risk', progressPercent: 33,
      startDate: new Date('2026-08-01'), targetDate: new Date('2026-12-31'),
      weight: 10, owner: 'João Ferreira', stakeholders: ['Marketing'],
      alignment: 'Marca pessoal e employer branding',
      keyResults: [
        { id: 11, description: 'Publicar artigos', target: '3 artigos', current: '1 artigo', progressPercent: 33, status: 'at-risk' }
      ]
    }
  ]);

  constructor() { }

  // ============ RESUMO DE AVALIAÇÕES ============
  getSummary(): Observable<EvaluationSummary> {
    const data: EvaluationSummary = {
      currentCycle: 'Avaliação Anual 2026',
      status: 'manager-review',
      daysRemaining: 18,
      overallScore: 4.2,
      lastEvaluation: new Date('2026-01-15'),
      nextEvaluation: new Date('2026-12-15'),
      trend: 'up',
      avgSelfScore: 4.3,
      avgManagerScore: 4.1,
      potential: 'high',
      performance: 'exceeds'
    };
    return of(data).pipe(delay(300));
  }

  // ============ LISTA DE AVALIAÇÕES ============
  getEvaluations(): Observable<Evaluation[]> {
    const data: Evaluation[] = [
      {
        id: 1, type: '360', period: 'annual', year: 2026,
        title: 'Avaliação Anual 2026', status: 'manager-review',
        startDate: new Date('2026-11-15'), dueDate: new Date('2026-12-15'),
        evaluator: 'Eng.ª Maria Silva', evaluatorRole: 'Diretora de TI',
        overallScore: undefined,
        scores: [
          { competence: 'Angular / TypeScript', category: 'technical', selfScore: 5, managerScore: 4, weight: 20 },
          { competence: 'Arquitetura de Software', category: 'technical', selfScore: 4, managerScore: 4, weight: 15 },
          { competence: 'Liderança Técnica', category: 'leadership', selfScore: 3, managerScore: 3, weight: 15 },
          { competence: 'Comunicação', category: 'behavioral', selfScore: 4, managerScore: 4, weight: 15 },
          { competence: 'Entregas / Resultados', category: 'results', selfScore: 5, managerScore: 4, weight: 20 },
          { competence: 'Trabalho em Equipa', category: 'behavioral', selfScore: 5, managerScore: 5, weight: 15 }
        ],
        strengths: 'Capacidade técnica excecional e autonomia na resolução de problemas complexos.',
        improvements: 'Desenvolver competências de liderança e comunicação executiva.'
      },
      {
        id: 2, type: 'manager', period: 'annual', year: 2025,
        title: 'Avaliação Anual 2025', status: 'acknowledged',
        startDate: new Date('2025-11-15'), dueDate: new Date('2025-12-15'),
        completedAt: new Date('2025-12-10'),
        evaluator: 'Eng.ª Maria Silva', evaluatorRole: 'Diretora de TI',
        overallScore: 4.3, potential: 'high', performance: 'exceeds',
        scores: [
          { competence: 'Angular / TypeScript', category: 'technical', selfScore: 5, managerScore: 5, finalScore: 5, weight: 20 },
          { competence: 'Arquitetura de Software', category: 'technical', selfScore: 4, managerScore: 4, finalScore: 4, weight: 15 },
          { competence: 'Liderança Técnica', category: 'leadership', selfScore: 3, managerScore: 4, finalScore: 3, weight: 15 },
          { competence: 'Comunicação', category: 'behavioral', selfScore: 4, managerScore: 4, finalScore: 4, weight: 15 },
          { competence: 'Entregas / Resultados', category: 'results', selfScore: 5, managerScore: 5, finalScore: 5, weight: 20 },
          { competence: 'Trabalho em Equipa', category: 'behavioral', selfScore: 4, managerScore: 4, finalScore: 4, weight: 15 }
        ],
        strengths: 'Excelente desempenho técnico e capacidade de entrega consistente.',
        improvements: 'Reforçar presença em reuniões de alto nível e comunicação com stakeholders.',
        managerComment: 'Colaborador exemplar. Pronto para desafios de liderança a curto prazo.',
        developmentPlan: 'Focar em liderança e comunicação executiva durante 2026.'
      },
      {
        id: 3, type: 'self', period: 'annual', year: 2025,
        title: 'Autoavaliação 2025', status: 'completed',
        startDate: new Date('2025-10-15'), dueDate: new Date('2025-11-15'),
        completedAt: new Date('2025-11-10'),
        evaluator: 'João Ferreira', evaluatorRole: 'Autoavaliação',
        overallScore: 4.5,
        scores: [
          { competence: 'Angular / TypeScript', category: 'technical', selfScore: 5, weight: 20 },
          { competence: 'Arquitetura de Software', category: 'technical', selfScore: 4, weight: 15 },
          { competence: 'Liderança Técnica', category: 'leadership', selfScore: 3, weight: 15 },
          { competence: 'Comunicação', category: 'behavioral', selfScore: 4, weight: 15 },
          { competence: 'Entregas / Resultados', category: 'results', selfScore: 5, weight: 20 },
          { competence: 'Trabalho em Equipa', category: 'behavioral', selfScore: 5, weight: 15 }
        ],
        strengths: 'Boa execução técnica, entregas dentro do prazo.',
        improvements: 'Desenvolver capacidades de liderança.'
      },
      {
        id: 4, type: 'manager', period: 'annual', year: 2024,
        title: 'Avaliação Anual 2024', status: 'acknowledged',
        startDate: new Date('2024-11-15'), dueDate: new Date('2024-12-15'),
        completedAt: new Date('2024-12-12'),
        evaluator: 'Eng.ª Maria Silva', evaluatorRole: 'Diretora de TI',
        overallScore: 4.0, potential: 'medium', performance: 'exceeds',
        scores: [
          { competence: 'Angular / TypeScript', category: 'technical', selfScore: 5, managerScore: 5, finalScore: 5, weight: 20 },
          { competence: 'Arquitetura de Software', category: 'technical', selfScore: 4, managerScore: 4, finalScore: 4, weight: 15 },
          { competence: 'Liderança Técnica', category: 'leadership', selfScore: 3, managerScore: 3, finalScore: 3, weight: 15 },
          { competence: 'Comunicação', category: 'behavioral', selfScore: 3, managerScore: 3, finalScore: 3, weight: 15 },
          { competence: 'Entregas / Resultados', category: 'results', selfScore: 5, managerScore: 5, finalScore: 5, weight: 20 },
          { competence: 'Trabalho em Equipa', category: 'behavioral', selfScore: 4, managerScore: 4, finalScore: 4, weight: 15 }
        ],
        strengths: 'Boa evolução técnica ao longo do ano.',
        improvements: 'Comunicação e liderança a melhorar.',
        managerComment: 'Colaborador de confiança com grande potencial de crescimento.'
      }
    ];
    return of(data).pipe(delay(300));
  }

  getEvaluationById(id: number): Observable<Evaluation | undefined> {
    return this.getEvaluations().pipe(map(list => list.find(e => e.id === id)));
  }

  // ============ OBJETIVOS ============
  getObjectives(): Observable<Objective[]> {
    return this.objectives$.asObservable();
  }

  getObjectivesSummary(): Observable<ObjectivesSummary> {
    const list = this.objectives$.value;
    const data: ObjectivesSummary = {
      total: list.length,
      inProgress: list.filter(o => o.status === 'in-progress').length,
      completed: list.filter(o => o.status === 'completed').length,
      atRisk: list.filter(o => o.status === 'at-risk').length,
      avgProgress: Math.round(list.reduce((s, o) => s + o.progressPercent, 0) / list.length),
      alignmentScore: 92
    };
    return of(data).pipe(delay(200));
  }

  updateObjectiveProgress(id: number, progress: number): Observable<{ success: boolean; message: string }> {
    const list = this.objectives$.value.map(o => {
      if (o.id === id) {
        return { ...o, progressPercent: progress, status: progress >= 100 ? 'completed' as const : o.status };
      }
      return o;
    });
    this.objectives$.next(list);
    return of({ success: true, message: 'Progresso atualizado!' }).pipe(delay(400));
  }

  // ============ AÇÕES ============
  submitEvaluation(id: number, payload: any): Observable<{ success: boolean; message: string }> {
    return of({ success: true, message: 'Avaliação submetida com sucesso!' }).pipe(delay(700));
  }
}