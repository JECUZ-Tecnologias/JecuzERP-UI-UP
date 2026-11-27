import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, delay } from 'rxjs';
import { map } from 'rxjs/operators';
import {
  SupportRequest, RequestSummary, RequestTypeOption, NewRequestPayload,
  RequestType, RequestStatus
} from '../models/request.model';

@Injectable({ providedIn: 'root' })
export class RequestService {

  private requests$ = new BehaviorSubject<SupportRequest[]>([
    {
      id: 1, reference: 'REQ-2026-00124',
      type: 'document', category: 'hr',
      title: 'Declaração de vínculo laboral',
      description: 'Solicito declaração de vínculo laboral para apresentar ao banco.',
      status: 'pending', priority: 'high',
      createdAt: new Date('2026-09-28'), updatedAt: new Date('2026-09-28'),
      dueDate: new Date('2026-10-02'),
      requester: 'João Manuel Ferreira',
      assignedTo: 'RH — Ana Costa',
      attachments: [],
      history: [
        { id: 1, action: 'Pedido submetido', performedBy: 'João Manuel Ferreira', role: 'Colaborador', date: new Date('2026-09-28T10:30:00'), status: 'pending' }
      ]
    },
    {
      id: 2, reference: 'REQ-2026-00123',
      type: 'advance', category: 'finance',
      title: 'Adiantamento salarial — despesas médicas',
      description: 'Solicito adiantamento de 250.000 Kz para despesas médicas familiares.',
      status: 'in-review', priority: 'high',
      createdAt: new Date('2026-09-25'), updatedAt: new Date('2026-09-27'),
      dueDate: new Date('2026-09-30'),
      requester: 'João Manuel Ferreira',
      assignedTo: 'Financeiro — Pedro Santos',
      attachments: [
        { id: 1, name: 'orcamento-hospital.pdf', size: 245000, type: 'application/pdf' }
      ],
      history: [
        { id: 1, action: 'Pedido submetido', performedBy: 'João Manuel Ferreira', role: 'Colaborador', date: new Date('2026-09-25T14:20:00'), status: 'pending' },
        { id: 2, action: 'Em análise', performedBy: 'Pedro Santos', role: 'Financeiro', date: new Date('2026-09-27T09:15:00'), status: 'in-review', comment: 'A validar orçamento e política de adiantamentos' }
      ]
    },
    {
      id: 3, reference: 'REQ-2026-00122',
      type: 'equipment', category: 'it',
      title: 'Substituição de portátil',
      description: 'O meu portátil atual tem mais de 4 anos. Solicito substituição.',
      status: 'pending', priority: 'medium',
      createdAt: new Date('2026-09-22'), updatedAt: new Date('2026-09-22'),
      requester: 'João Manuel Ferreira',
      assignedTo: 'TI — Suporte',
      attachments: [],
      history: [
        { id: 1, action: 'Pedido submetido', performedBy: 'João Manuel Ferreira', role: 'Colaborador', date: new Date('2026-09-22T11:00:00'), status: 'pending' }
      ]
    },
    {
      id: 4, reference: 'REQ-2026-00121',
      type: 'certificate', category: 'hr',
      title: 'Certificado de formação Angular',
      description: 'Solicito emissão de certificado interno de conclusão da formação Angular Avançado.',
      status: 'approved', priority: 'low',
      createdAt: new Date('2026-09-15'), updatedAt: new Date('2026-09-18'),
      dueDate: new Date('2026-09-25'),
      requester: 'João Manuel Ferreira',
      approvedBy: 'RH — Maria Silva',
      attachments: [
        { id: 1, name: 'comprovativo-formacao.pdf', size: 180000, type: 'application/pdf' }
      ],
      history: [
        { id: 1, action: 'Pedido submetido', performedBy: 'João Manuel Ferreira', role: 'Colaborador', date: new Date('2026-09-15T09:00:00'), status: 'pending' },
        { id: 2, action: 'Aprovado', performedBy: 'Maria Silva', role: 'RH', date: new Date('2026-09-18T15:30:00'), status: 'approved', comment: 'Aprovado. Certificado disponível em 5 dias úteis.' }
      ]
    },
    {
      id: 5, reference: 'REQ-2026-00120',
      type: 'schedule', category: 'hr',
      title: 'Ajuste de horário — trabalho remoto',
      description: 'Solicito autorização para trabalhar remotamente 2 dias por semana.',
      status: 'completed', priority: 'medium',
      createdAt: new Date('2026-08-20'), updatedAt: new Date('2026-09-05'),
      completedAt: new Date('2026-09-05'),
      requester: 'João Manuel Ferreira',
      approvedBy: 'Eng.ª Maria Silva',
      attachments: [],
      history: [
        { id: 1, action: 'Pedido submetido', performedBy: 'João Manuel Ferreira', role: 'Colaborador', date: new Date('2026-08-20T10:00:00'), status: 'pending' },
        { id: 2, action: 'Aprovado', performedBy: 'Maria Silva', role: 'Diretora TI', date: new Date('2026-08-25T14:30:00'), status: 'approved', comment: 'Aprovado mediante cumprimento de objetivos.' },
        { id: 3, action: 'Concluído', performedBy: 'Sistema', role: 'Sistema', date: new Date('2026-09-05T00:00:00'), status: 'completed' }
      ]
    },
    {
      id: 6, reference: 'REQ-2026-00119',
      type: 'reimbursement', category: 'finance',
      title: 'Reembolso formação externa',
      description: 'Reembolso de despesa com formação externa em segurança da informação.',
      status: 'completed', priority: 'low',
      createdAt: new Date('2026-08-05'), updatedAt: new Date('2026-08-20'),
      completedAt: new Date('2026-08-20'),
      requester: 'João Manuel Ferreira',
      approvedBy: 'RH — Ana Costa',
      attachments: [
        { id: 1, name: 'fatura-formacao.pdf', size: 120000, type: 'application/pdf' },
        { id: 2, name: 'certificado.pdf', size: 95000, type: 'application/pdf' }
      ],
      history: [
        { id: 1, action: 'Pedido submetido', performedBy: 'João Manuel Ferreira', role: 'Colaborador', date: new Date('2026-08-05T16:00:00'), status: 'pending' },
        { id: 2, action: 'Aprovado', performedBy: 'Ana Costa', role: 'RH', date: new Date('2026-08-10T11:00:00'), status: 'approved' },
        { id: 3, action: 'Concluído', performedBy: 'Financeiro', role: 'Financeiro', date: new Date('2026-08-20T10:00:00'), status: 'completed' }
      ]
    },
    {
      id: 7, reference: 'REQ-2026-00118',
      type: 'data-change', category: 'hr',
      title: 'Atualização de contactos de emergência',
      description: 'Atualização do contacto de emergência após mudança de número.',
      status: 'rejected', priority: 'low',
      createdAt: new Date('2026-07-10'), updatedAt: new Date('2026-07-15'),
      requester: 'João Manuel Ferreira',
      assignedTo: 'RH — Ana Costa',
      attachments: [],
      history: [
        { id: 1, action: 'Pedido submetido', performedBy: 'João Manuel Ferreira', role: 'Colaborador', date: new Date('2026-07-10T09:30:00'), status: 'pending' },
        { id: 2, action: 'Rejeitado', performedBy: 'Ana Costa', role: 'RH', date: new Date('2026-07-15T10:00:00'), status: 'rejected', comment: 'Por favor utilize o formulário de edição de perfil no Portal.' }
      ]
    },
    {
      id: 8, reference: 'REQ-2026-00117',
      type: 'declaration', category: 'hr',
      title: 'Declaração de rendimentos para IRS',
      description: 'Declaração anual de rendimentos para efeitos de IRS.',
      status: 'completed', priority: 'medium',
      createdAt: new Date('2026-03-01'), updatedAt: new Date('2026-03-15'),
      completedAt: new Date('2026-03-15'),
      requester: 'João Manuel Ferreira',
      approvedBy: 'RH — Ana Costa',
      attachments: [],
      history: [
        { id: 1, action: 'Pedido submetido', performedBy: 'João Manuel Ferreira', role: 'Colaborador', date: new Date('2026-03-01T08:30:00'), status: 'pending' },
        { id: 2, action: 'Aprovado', performedBy: 'Ana Costa', role: 'RH', date: new Date('2026-03-05T16:00:00'), status: 'approved' },
        { id: 3, action: 'Concluído', performedBy: 'RH', role: 'RH', date: new Date('2026-03-15T11:00:00'), status: 'completed' }
      ]
    }
  ]);

  private requestTypes: RequestTypeOption[] = [
    { value: 'vacation',     label: 'Férias',                 description: 'Pedido de férias ou dias de descanso',               icon: 'fa-umbrella-beach', color: '#0b3ba3', category: 'hr',      requiresAttachment: false, estimatedDays: 3 },
    { value: 'leave',        label: 'Licença',                description: 'Licença de maternidade, paternidade ou outra',       icon: 'fa-baby',            color: '#db2777', category: 'hr',      requiresAttachment: true,  estimatedDays: 5 },
    { value: 'advance',      label: 'Adiantamento',           description: 'Adiantamento salarial a descontar em parcelas',     icon: 'fa-hand-holding-usd', color: '#ea580c', category: 'finance', requiresAttachment: false, estimatedDays: 3 },
    { value: 'document',     label: 'Documento',              description: 'Solicitar documento do processo pessoal',           icon: 'fa-file-alt',        color: '#0891b2', category: 'hr',      requiresAttachment: false, estimatedDays: 2 },
    { value: 'certificate',  label: 'Certificado',            description: 'Certificado de formação, vínculo ou outro',         icon: 'fa-certificate',     color: '#7c3aed', category: 'hr',      requiresAttachment: false, estimatedDays: 5 },
    { value: 'declaration',  label: 'Declaração',             description: 'Declaração de rendimentos, vínculo ou serviço',     icon: 'fa-file-signature',  color: '#16a34a', category: 'hr',      requiresAttachment: false, estimatedDays: 3 },
    { value: 'data-change',  label: 'Alteração de Dados',     description: 'Alteração de dados pessoais ou bancários',          icon: 'fa-user-edit',       color: '#0b3ba3', category: 'hr',      requiresAttachment: true,  estimatedDays: 3 },
    { value: 'reimbursement', label: 'Reembolso',             description: 'Reembolso de despesas de trabalho',                 icon: 'fa-receipt',         color: '#0891b2', category: 'finance', requiresAttachment: true,  estimatedDays: 7 },
    { value: 'equipment',    label: 'Equipamento',            description: 'Solicitar ou substituir equipamento de trabalho',   icon: 'fa-laptop',          color: '#64748b', category: 'it',      requiresAttachment: false, estimatedDays: 10 },
    { value: 'training',     label: 'Formação',               description: 'Inscrição em formação externa ou interna',          icon: 'fa-graduation-cap',  color: '#7c3aed', category: 'hr',      requiresAttachment: false, estimatedDays: 5 },
    { value: 'schedule',     label: 'Horário',                description: 'Ajuste de horário ou trabalho remoto',              icon: 'fa-clock',           color: '#16a34a', category: 'hr',      requiresAttachment: false, estimatedDays: 5 },
    { value: 'other',        label: 'Outro',                  description: 'Pedido não categorizado',                           icon: 'fa-ellipsis-h',      color: '#64748b', category: 'other',   requiresAttachment: false, estimatedDays: 5 }
  ];

  constructor() { }

  // ============ RESUMO ============
  getSummary(): Observable<RequestSummary> {
    const list = this.requests$.value;
    const completed = list.filter(r => r.status === 'completed');
    const totalDays = completed.reduce((sum, r) => {
      const days = r.completedAt ? Math.ceil((new Date(r.completedAt).getTime() - new Date(r.createdAt).getTime()) / (1000 * 60 * 60 * 24)) : 0;
      return sum + days;
    }, 0);

    const data: RequestSummary = {
      total: list.length,
      pending: list.filter(r => r.status === 'pending').length,
      inReview: list.filter(r => r.status === 'in-review').length,
      approved: list.filter(r => r.status === 'approved').length,
      completed: completed.length,
      rejected: list.filter(r => r.status === 'rejected').length,
      avgCompletionDays: completed.length ? Math.round(totalDays / completed.length) : 0
    };
    return of(data).pipe(delay(200));
  }

  // ============ TIPOS ============
  getRequestTypes(): RequestTypeOption[] {
    return this.requestTypes;
  }

  getRequestTypeOption(type: RequestType): RequestTypeOption | undefined {
    return this.requestTypes.find(t => t.value === type);
  }

  // ============ LISTAS ============
  getAllRequests(): Observable<SupportRequest[]> {
    return this.requests$.asObservable();
  }

  getOngoingRequests(): Observable<SupportRequest[]> {
    return of(this.requests$.value.filter(r =>
      r.status === 'pending' || r.status === 'in-review' || r.status === 'approved' || r.status === 'draft'
    )).pipe(delay(300));
  }

  getPendingRequests(): Observable<SupportRequest[]> {
    return of(this.requests$.value.filter(r => r.status === 'pending')).pipe(delay(300));
  }

  getHistoryRequests(): Observable<SupportRequest[]> {
    return of(this.requests$.value.filter(r =>
      r.status === 'completed' || r.status === 'rejected' || r.status === 'cancelled'
    )).pipe(delay(300));
  }

  getRequestById(id: number): Observable<SupportRequest | undefined> {
    return this.requests$.pipe(map(list => list.find(r => r.id === id)));
  }

  // ============ AÇÕES ============
  createRequest(payload: NewRequestPayload): Observable<{ success: boolean; message: string; reference?: string }> {
    const typeOpt = this.getRequestTypeOption(payload.type);
    const ref = 'REQ-2026-' + String(this.requests$.value.length + 125).padStart(5, '0');

    const newRequest: SupportRequest = {
      id: Date.now(),
      reference: ref,
      type: payload.type,
      category: typeOpt?.category || 'other',
      title: payload.title,
      description: payload.description,
      status: 'pending',
      priority: payload.priority,
      createdAt: new Date(),
      updatedAt: new Date(),
      dueDate: payload.dueDate ? new Date(payload.dueDate) : undefined,
      requester: 'João Manuel Ferreira',
      attachments: payload.attachments,
      history: [
        { id: 1, action: 'Pedido submetido', performedBy: 'João Manuel Ferreira', role: 'Colaborador', date: new Date(), status: 'pending' }
      ]
    };

    this.requests$.next([newRequest, ...this.requests$.value]);
    return of({ success: true, message: 'Pedido submetido com sucesso!', reference: ref }).pipe(delay(700));
  }

  cancelRequest(id: number): Observable<{ success: boolean; message: string }> {
    const list = this.requests$.value.map(r => {
      if (r.id === id && (r.status === 'pending' || r.status === 'in-review')) {
        return {
          ...r,
          status: 'cancelled' as RequestStatus,
          updatedAt: new Date(),
          history: [...r.history, {
            id: r.history.length + 1,
            action: 'Cancelado',
            performedBy: 'João Manuel Ferreira',
            role: 'Colaborador',
            date: new Date(),
            status: 'cancelled' as RequestStatus
          }]
        };
      }
      return r;
    });
    this.requests$.next(list);
    return of({ success: true, message: 'Pedido cancelado.' }).pipe(delay(500));
  }
}