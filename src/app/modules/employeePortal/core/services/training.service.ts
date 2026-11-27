import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, delay } from 'rxjs';
import { map } from 'rxjs/operators';
import {
  TrainingCourse, TrainingEnrollment, DevelopmentPlan, DevelopmentGoal,
  EnrollmentPayload, GoalPayload
} from '../models/training.model';

@Injectable({ providedIn: 'root' })
export class TrainingService {

  // ============ ESTADO ============
  private enrollments$ = new BehaviorSubject<TrainingEnrollment[]>([
    { id: 1, courseId: 1, courseTitle: 'Angular Avançado',             category: 'technical',   status: 'in-progress', progressPercent: 65, enrolledAt: new Date('2026-08-15'), startedAt: new Date('2026-08-20'), durationHours: 40, instructor: 'Eng. João Silva',   imageUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80' },
    { id: 2, courseId: 2, courseTitle: 'Segurança da Informação',      category: 'compliance',  status: 'in-progress', progressPercent: 40, enrolledAt: new Date('2026-09-01'), startedAt: new Date('2026-09-05'), durationHours: 20, instructor: 'Dr.ª Ana Costa',   imageUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80' },
    { id: 3, courseId: 3, courseTitle: 'Liderança de Equipas',         category: 'leadership',  status: 'completed',   progressPercent: 100, enrolledAt: new Date('2026-06-01'), startedAt: new Date('2026-06-10'), completedAt: new Date('2026-07-15'), grade: 17, certificateUrl: '#', durationHours: 30, instructor: 'Prof. Manuel Dias', imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80' },
    { id: 4, courseId: 4, courseTitle: 'SQL para Análise de Dados',    category: 'technical',   status: 'completed',   progressPercent: 100, enrolledAt: new Date('2026-04-01'), startedAt: new Date('2026-04-05'), completedAt: new Date('2026-05-20'), grade: 19, certificateUrl: '#', durationHours: 25, instructor: 'Eng.ª Sofia Nunes', imageUrl: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&q=80' },
    { id: 5, courseId: 5, courseTitle: 'Inglês Técnico — Nível B2',    category: 'language',    status: 'in-progress', progressPercent: 25, enrolledAt: new Date('2026-09-10'), startedAt: new Date('2026-09-15'), durationHours: 60, instructor: 'Ms. Sarah Johnson',  imageUrl: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=800&q=80' },
    { id: 6, courseId: 6, courseTitle: 'Comunicação Assertiva',        category: 'soft-skills', status: 'completed',   progressPercent: 100, enrolledAt: new Date('2026-02-01'), startedAt: new Date('2026-02-05'), completedAt: new Date('2026-03-01'), grade: 18, certificateUrl: '#', durationHours: 15, instructor: 'Dr.ª Carla Mendes', imageUrl: 'https://images.unsplash.com/photo-1552581234-26160f608093?w=800&q=80' }
  ]);

  private plan$ = new BehaviorSubject<DevelopmentPlan>({
    id: 1,
    employeeId: 'JEC-00124',
    year: 2026,
    careerObjective: 'Tornar-me Tech Lead da equipa de Backend até ao final de 2027, liderando projetos de arquitetura de sistemas distribuídos.',
    strengths: 'Forte base técnica em Angular, Node.js e SQL. Boa capacidade analítica e de resolução de problemas complexos. Autonomia e proatividade.',
    areasToImprove: 'Liderança de equipas técnicas, comunicação com stakeholders não-técnicos, inglês técnico avançado.',
    manager: 'Eng.ª Maria Silva',
    lastUpdated: new Date('2026-09-15'),
    goals: [
      { id: 1, title: 'Concluir certificação Angular', description: 'Obter certificação oficial Google/Angular nível avançado', status: 'in-progress', priority: 'high',   targetDate: new Date('2026-12-31'), progressPercent: 65, category: 'technical',   trainingCourseId: 1, trainingCourseTitle: 'Angular Avançado' },
      { id: 2, title: 'Formação em Liderança',          description: 'Curso de liderança de equipas técnicas com avaliação prática', status: 'completed', priority: 'high', targetDate: new Date('2026-08-31'), progressPercent: 100, category: 'leadership', trainingCourseId: 3, trainingCourseTitle: 'Liderança de Equipas' },
      { id: 3, title: 'Inglês técnico B2',              description: 'Atingir nível B2 em inglês técnico para reuniões internacionais', status: 'in-progress', priority: 'medium', targetDate: new Date('2027-03-31'), progressPercent: 25, category: 'language', trainingCourseId: 5, trainingCourseTitle: 'Inglês Técnico — Nível B2' },
      { id: 4, title: 'Mentoria de juniores',           description: 'Acompanhar 2 programadores juniores durante 6 meses', status: 'pending', priority: 'medium', targetDate: new Date('2027-06-30'), progressPercent: 0, category: 'soft-skills' }
    ]
  });

  constructor() { }

  // ============ CATÁLOGO ============
  getCatalog(): Observable<TrainingCourse[]> {
    const courses: TrainingCourse[] = [
      { id: 1, title: 'Angular Avançado',              description: 'Arquitetura avançada, RxJS, otimização de performance e padrões enterprise.',              category: 'technical',   level: 'advanced',     modality: 'online',     durationHours: 40, instructor: 'Eng. João Silva',        provider: 'Angular Academy',   mandatory: false, rating: 4.8, enrolledCount: 24, maxCapacity: 30, startDate: new Date('2026-10-15'), endDate: new Date('2026-11-30'), isEnrolled: true, imageUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80' },
      { id: 2, title: 'Segurança da Informação',       description: 'Fundamentos de cibersegurança, GDPR, gestão de identidades e resposta a incidentes.',      category: 'compliance',  level: 'intermediate', modality: 'hybrid',     durationHours: 20, instructor: 'Dr.ª Ana Costa',         provider: 'Jecuz Academy',     mandatory: true,  rating: 4.6, enrolledCount: 42, maxCapacity: 50, startDate: new Date('2026-10-01'), endDate: new Date('2026-10-20'), isEnrolled: true, imageUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80' },
      { id: 7, title: 'DevOps com Docker e Kubernetes', description: 'Contentorização, orquestração e CI/CD para ambientes cloud-native.',                     category: 'technical',   level: 'advanced',     modality: 'online',     durationHours: 50, instructor: 'Eng. Pedro Rodrigues',  provider: 'Cloud Native School', mandatory: false, rating: 4.9, enrolledCount: 18, maxCapacity: 25, startDate: new Date('2026-11-10'), endDate: new Date('2027-01-15'), isEnrolled: false, imageUrl: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&q=80' },
      { id: 8, title: 'Gestão Ágil de Projetos',        description: 'Scrum, Kanban, métricas ágeis e facilitação de cerimónias.',                             category: 'leadership',  level: 'intermediate', modality: 'presential', durationHours: 30, instructor: 'Eng.ª Rita Ferreira',   provider: 'Agile Institute',   mandatory: false, rating: 4.5, enrolledCount: 15, maxCapacity: 20, startDate: new Date('2026-11-05'), endDate: new Date('2026-12-10'), isEnrolled: false, imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80' },
      { id: 9, title: 'Power BI para Análise de Dados', description: 'Modelação de dados, DAX, visualizações interativas e publicação de relatórios.',        category: 'technical',   level: 'beginner',     modality: 'online',     durationHours: 25, instructor: 'Eng.º Miguel Rocha',    provider: 'Data Academy',      mandatory: false, rating: 4.7, enrolledCount: 28, maxCapacity: 40, startDate: new Date('2026-10-20'), endDate: new Date('2026-11-25'), isEnrolled: false, imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80' },
      { id: 10, title: 'Fiscalidade Angolana para RH',  description: 'IRT, Segurança Social, retenções na fonte e obrigações declarativas.',                   category: 'compliance',  level: 'intermediate', modality: 'presential', durationHours: 16, instructor: 'Dr.ª Rosa Santos',      provider: 'AGT Academy',       mandatory: false, rating: 4.3, enrolledCount: 12, maxCapacity: 20, startDate: new Date('2026-11-15'), endDate: new Date('2026-11-30'), isEnrolled: false, imageUrl: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80' },
      { id: 11, title: 'Comunicação para Líderes',      description: 'Comunicação persuasiva, feedback construtivo e gestão de conflitos.',                    category: 'soft-skills', level: 'intermediate', modality: 'hybrid',     durationHours: 20, instructor: 'Dra. Marta Alves',       provider: 'SoftSkills Co',     mandatory: false, rating: 4.6, enrolledCount: 20, maxCapacity: 25, startDate: new Date('2026-12-01'), endDate: new Date('2026-12-15'), isEnrolled: false, imageUrl: 'https://images.unsplash.com/photo-1552581234-26160f608093?w=800&q=80' },
      { id: 12, title: 'TypeScript Avançado',           description: 'Generics avançados, decorators, tipos condicionais e padrões avançados.',               category: 'technical',   level: 'advanced',     modality: 'online',     durationHours: 30, instructor: 'Eng. João Silva',        provider: 'TypeScript Mastery', mandatory: false, rating: 4.8, enrolledCount: 22, maxCapacity: 30, startDate: new Date('2026-12-05'), endDate: new Date('2027-01-20'), isEnrolled: false, imageUrl: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&q=80' }
    ];
    return of(courses).pipe(delay(300));
  }

  // ============ AS MINHAS FORMAÇÕES ============
  getMyTrainings(): Observable<TrainingEnrollment[]> {
    return this.enrollments$.asObservable();
  }

  getInProgress(): Observable<TrainingEnrollment[]> {
    return of(this.enrollments$.value.filter(
      e => e.status === 'in-progress' || e.status === 'enrolled'
    )).pipe(delay(300));
  }

  getCompleted(): Observable<TrainingEnrollment[]> {
    return of(this.enrollments$.value.filter(e => e.status === 'completed')).pipe(delay(300));
  }

  // ============ BUSCAS INDIVIDUAIS ============
  getCourseById(id: number): Observable<TrainingCourse | undefined> {
    return this.getCatalog().pipe(map(courses => courses.find(c => c.id === id)));
  }

  getGoalById(id: number): Observable<DevelopmentGoal | undefined> {
    return this.getDevelopmentPlan().pipe(map(plan => plan.goals.find(g => g.id === id)));
  }

  // ============ VERIFICAÇÃO ============
  isEnrolled(courseId: number): boolean {
    return this.enrollments$.value.some(
      e => e.courseId === courseId && e.status !== 'cancelled'
    );
  }

  // ============ PLANO DE DESENVOLVIMENTO ============
  getDevelopmentPlan(): Observable<DevelopmentPlan> {
    return this.plan$.asObservable();
  }

  // ============ AÇÕES ============
  enrollInCourse(payload: EnrollmentPayload): Observable<{ success: boolean; message: string }> {
    if (!payload.courseId) {
      return of({ success: false, message: 'Curso inválido.' }).pipe(delay(300));
    }
    return of({ success: true, message: 'Inscrição realizada com sucesso!' }).pipe(delay(800));
  }

  addGoal(payload: GoalPayload): Observable<{ success: boolean; message: string; goal?: DevelopmentGoal }> {
    const goal: DevelopmentGoal = {
      id: Date.now(),
      title: payload.title,
      description: payload.description,
      status: 'pending',
      priority: payload.priority,
      targetDate: new Date(payload.targetDate),
      progressPercent: 0,
      category: payload.category,
      trainingCourseId: payload.trainingCourseId
    };
    const plan = this.plan$.value;
    this.plan$.next({ ...plan, goals: [...plan.goals, goal], lastUpdated: new Date() });
    return of({ success: true, message: 'Objetivo adicionado!', goal }).pipe(delay(600));
  }

  updateGoal(id: number, payload: GoalPayload): Observable<{ success: boolean; message: string }> {
    const plan = this.plan$.value;
    const goals = plan.goals.map(g => g.id === id ? {
      ...g,
      title: payload.title,
      description: payload.description,
      priority: payload.priority,
      category: payload.category,
      targetDate: new Date(payload.targetDate),
      trainingCourseId: payload.trainingCourseId
    } : g);
    this.plan$.next({ ...plan, goals, lastUpdated: new Date() });
    return of({ success: true, message: 'Objetivo atualizado!' }).pipe(delay(600));
  }

  deleteGoal(id: number): Observable<{ success: boolean; message: string }> {
    const plan = this.plan$.value;
    this.plan$.next({
      ...plan,
      goals: plan.goals.filter(g => g.id !== id),
      lastUpdated: new Date()
    });
    return of({ success: true, message: 'Objetivo removido.' }).pipe(delay(400));
  }

  updatePlanInfo(payload: Partial<DevelopmentPlan>): Observable<{ success: boolean; message: string }> {
    const plan = this.plan$.value;
    this.plan$.next({ ...plan, ...payload, lastUpdated: new Date() });
    return of({ success: true, message: 'Plano atualizado!' }).pipe(delay(600));
  }
}