import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, delay } from 'rxjs';
import { map } from 'rxjs/operators';
import {
  Ticket, TicketSummary, CategoryOption, HelpArticle, FaqItem,
  NewTicketPayload, TicketStatus, TicketCategory
} from '../models/helpdesk.model';

@Injectable({ providedIn: 'root' })
export class HelpdeskService {

  private tickets$ = new BehaviorSubject<Ticket[]>([
    {
      id: 1, reference: 'TK-2026-00412',
      subject: 'Erro ao aceder ao Portal do Colaborador',
      description: 'Ao tentar aceder ao portal recebo erro 500 na página de perfil.',
      category: 'it', status: 'in-progress', priority: 'high',
      createdAt: new Date('2026-09-28T09:15:00'), updatedAt: new Date('2026-09-28T14:30:00'),
      slaDeadline: new Date('2026-09-29T09:15:00'),
      assignedTo: 'TI — Eng. Pedro Rodrigues',
      attachments: [{ id: 1, name: 'screenshot-erro.png', size: 145000, type: 'image/png' }],
      tags: ['bug', 'portal'],
      messages: [
        { id: 1, author: 'João Ferreira', authorRole: 'Colaborador', isStaff: false, message: 'Ao tentar aceder ao portal recebo erro 500 na página de perfil. Segue screenshot.', date: new Date('2026-09-28T09:15:00'), attachments: [{ id: 1, name: 'screenshot-erro.png', size: 145000, type: 'image/png' }] },
        { id: 2, author: 'Eng. Pedro Rodrigues', authorRole: 'Suporte TI', isStaff: true, message: 'Bom dia João. Obrigado pelo report. Estamos a investigar. Será um problema de cache no servidor.', date: new Date('2026-09-28T14:30:00') }
      ]
    },
    {
      id: 2, reference: 'TK-2026-00411',
      subject: 'Solicitação de cópia do contrato atualizado',
      description: 'Preciso de cópia do contrato após a última promoção.',
      category: 'hr', status: 'waiting', priority: 'medium',
      createdAt: new Date('2026-09-25T11:00:00'), updatedAt: new Date('2026-09-27T10:15:00'),
      slaDeadline: new Date('2026-10-02T11:00:00'),
      assignedTo: 'RH — Ana Costa',
      attachments: [],
      tags: ['contrato'],
      messages: [
        { id: 1, author: 'João Ferreira', authorRole: 'Colaborador', isStaff: false, message: 'Preciso de cópia do contrato após a última promoção.', date: new Date('2026-09-25T11:00:00') },
        { id: 2, author: 'Ana Costa', authorRole: 'RH', isStaff: true, message: 'Bom dia. Vamos preparar o documento. Aguarde contacto.', date: new Date('2026-09-27T10:15:00') }
      ]
    },
    {
      id: 3, reference: 'TK-2026-00410',
      subject: 'Dúvida sobre subsídio de alimentação',
      description: 'Gostaria de saber se o valor do subsídio de alimentação será atualizado em outubro.',
      category: 'payroll', status: 'open', priority: 'low',
      createdAt: new Date('2026-09-24T15:30:00'), updatedAt: new Date('2026-09-24T15:30:00'),
      slaDeadline: new Date('2026-10-01T15:30:00'),
      attachments: [],
      tags: ['subsidio'],
      messages: [
        { id: 1, author: 'João Ferreira', authorRole: 'Colaborador', isStaff: false, message: 'Gostaria de saber se o valor do subsídio de alimentação será atualizado em outubro.', date: new Date('2026-09-24T15:30:00') }
      ]
    },
    {
      id: 4, reference: 'TK-2026-00408',
      subject: 'Pedido de acesso a SharePoint',
      description: 'Solicito acesso à pasta do projeto Alfa no SharePoint.',
      category: 'it', status: 'resolved', priority: 'medium',
      createdAt: new Date('2026-09-15T10:00:00'), updatedAt: new Date('2026-09-17T16:00:00'),
      resolvedAt: new Date('2026-09-17T16:00:00'),
      satisfactionRating: 5,
      assignedTo: 'TI — Eng. Pedro Rodrigues',
      attachments: [],
      tags: ['acesso'],
      messages: [
        { id: 1, author: 'João Ferreira', authorRole: 'Colaborador', isStaff: false, message: 'Solicito acesso à pasta do projeto Alfa no SharePoint.', date: new Date('2026-09-15T10:00:00') },
        { id: 2, author: 'Eng. Pedro Rodrigues', authorRole: 'Suporte TI', isStaff: true, message: 'Acesso concedido. Pode confirmar?', date: new Date('2026-09-17T15:00:00') },
        { id: 3, author: 'João Ferreira', authorRole: 'Colaborador', isStaff: false, message: 'Confirmado, obrigado!', date: new Date('2026-09-17T16:00:00') }
      ]
    },
    {
      id: 5, reference: 'TK-2026-00405',
      subject: 'Erro ao submeter pedido de férias',
      description: 'A plataforma dá erro quando tento submeter férias para outubro.',
      category: 'it', status: 'closed', priority: 'high',
      createdAt: new Date('2026-09-05T08:30:00'), updatedAt: new Date('2026-09-08T11:00:00'),
      resolvedAt: new Date('2026-09-07T17:30:00'), closedAt: new Date('2026-09-08T11:00:00'),
      satisfactionRating: 4,
      assignedTo: 'TI — Suporte',
      attachments: [],
      tags: ['bug'],
      messages: [
        { id: 1, author: 'João Ferreira', authorRole: 'Colaborador', isStaff: false, message: 'A plataforma dá erro quando tento submeter férias para outubro.', date: new Date('2026-09-05T08:30:00') },
        { id: 2, author: 'Suporte TI', authorRole: 'Suporte', isStaff: true, message: 'Bug identificado e corrigido em versão 2.3.4.', date: new Date('2026-09-07T17:30:00') },
        { id: 3, author: 'Sistema', authorRole: 'Automático', isStaff: true, message: 'Ticket fechado após 3 dias sem resposta.', date: new Date('2026-09-08T11:00:00') }
      ]
    },
    {
      id: 6, reference: 'TK-2026-00398',
      subject: 'Substituição de cadeira ergonómica',
      description: 'A minha cadeira atual está danificada. Solicito substituição.',
      category: 'facilities', status: 'closed', priority: 'low',
      createdAt: new Date('2026-08-20T14:00:00'), updatedAt: new Date('2026-08-28T10:00:00'),
      resolvedAt: new Date('2026-08-27T15:00:00'), closedAt: new Date('2026-08-28T10:00:00'),
      satisfactionRating: 5,
      attachments: [],
      tags: ['equipamento'],
      messages: [
        { id: 1, author: 'João Ferreira', authorRole: 'Colaborador', isStaff: false, message: 'A minha cadeira atual está danificada. Solicito substituição.', date: new Date('2026-08-20T14:00:00') },
        { id: 2, author: 'Facilities', authorRole: 'Facilities', isStaff: true, message: 'Substituição agendada para 27/08.', date: new Date('2026-08-25T09:00:00') },
        { id: 3, author: 'João Ferreira', authorRole: 'Colaborador', isStaff: false, message: 'Cadeira substituída, obrigado!', date: new Date('2026-08-27T15:00:00') }
      ]
    }
  ]);

  private categories: CategoryOption[] = [
    { value: 'hr',         label: 'Recursos Humanos', description: 'Contratos, certificados, declarações',     icon: 'fa-user-tie',       color: '#0b3ba3', estimatedHours: 24 },
    { value: 'it',         label: 'Tecnologia (TI)',  description: 'Problemas de sistemas, acessos, hardware',  icon: 'fa-laptop-code',    color: '#7c3aed', estimatedHours: 8 },
    { value: 'finance',    label: 'Financeiro',       description: 'Salários, pagamentos, reembolsos',           icon: 'fa-money-bill-wave', color: '#16a34a', estimatedHours: 24 },
    { value: 'payroll',    label: 'Processamento Salarial', description: 'Questões sobre processamento',         icon: 'fa-file-invoice-dollar', color: '#0891b2', estimatedHours: 24 },
    { value: 'benefits',   label: 'Benefícios',       description: 'Seguros, subsídios, wellness',              icon: 'fa-gift',           color: '#db2777', estimatedHours: 24 },
    { value: 'facilities', label: 'Instalações',      description: 'Escritório, equipamento, manutenção',        icon: 'fa-building',       color: '#ea580c', estimatedHours: 48 },
    { value: 'training',   label: 'Formação',         description: 'Inscrições, certificações, cursos',          icon: 'fa-graduation-cap', color: '#0b3ba3', estimatedHours: 48 },
    { value: 'other',      label: 'Outro',            description: 'Assunto não categorizado',                   icon: 'fa-ellipsis-h',     color: '#64748b', estimatedHours: 48 }
  ];

  constructor() { }

  // ============ RESUMO ============
  getSummary(): Observable<TicketSummary> {
    const list = this.tickets$.value;
    const data: TicketSummary = {
      total: list.length,
      open: list.filter(t => t.status === 'open').length,
      inProgress: list.filter(t => t.status === 'in-progress').length,
      waiting: list.filter(t => t.status === 'waiting').length,
      resolved: list.filter(t => t.status === 'resolved').length,
      closed: list.filter(t => t.status === 'closed').length,
      avgResolutionHours: 28,
      satisfactionScore: 4.7
    };
    return of(data).pipe(delay(200));
  }

  // ============ CATEGORIAS ============
  getCategories(): CategoryOption[] { return this.categories; }
  getCategoryOption(cat: TicketCategory): CategoryOption | undefined {
    return this.categories.find(c => c.value === cat);
  }

  // ============ LISTAS ============
  getAllTickets(): Observable<Ticket[]> { return this.tickets$.asObservable(); }

  getMyTickets(): Observable<Ticket[]> {
    return of(this.tickets$.value.filter(t =>
      t.status === 'open' || t.status === 'in-progress' || t.status === 'waiting'
    )).pipe(delay(300));
  }

  getHistoryTickets(): Observable<Ticket[]> {
    return of(this.tickets$.value.filter(t =>
      t.status === 'resolved' || t.status === 'closed' || t.status === 'cancelled'
    )).pipe(delay(300));
  }

  getTicketById(id: number): Observable<Ticket | undefined> {
    return this.tickets$.pipe(map(list => list.find(t => t.id === id)));
  }

  // ============ ARTIGOS E FAQ ============
  getArticles(): Observable<HelpArticle[]> {
    const data: HelpArticle[] = [
      { id: 1, title: 'Como alterar a minha password', summary: 'Passo a passo para alterar a password do Portal', category: 'it', views: 1240, helpful: 312 },
      { id: 2, title: 'Como solicitar férias no portal', summary: 'Guia completo sobre o processo de férias', category: 'hr', views: 985, helpful: 245 },
      { id: 3, title: 'Consultar recibos de vencimento', summary: 'Onde e como aceder aos recibos mensais', category: 'payroll', views: 1520, helpful: 412 },
      { id: 4, title: 'Configurar VPN corporativa', summary: 'Manual de configuração da VPN em Windows e Mac', category: 'it', views: 780, helpful: 180 },
      { id: 5, title: 'Adesão a benefícios de saúde', summary: 'Como aderir ao plano de saúde familiar', category: 'benefits', views: 620, helpful: 145 },
      { id: 6, title: 'Pedir declaração de vínculo', summary: 'Como solicitar declarações ao RH', category: 'hr', views: 890, helpful: 220 },
      { id: 7, title: 'Reportar problema de equipamento', summary: 'Passos para abrir ticket de TI', category: 'it', views: 510, helpful: 98 },
      { id: 8, title: 'Atualizar dados bancários', summary: 'Como atualizar IBAN no portal', category: 'finance', views: 720, helpful: 160 }
    ];
    return of(data).pipe(delay(300));
  }

  getFaqs(): Observable<FaqItem[]> {
    const data: FaqItem[] = [
      { id: 1, question: 'Quanto tempo demora a resposta a um ticket?', answer: 'O tempo de resposta depende da categoria e prioridade. Tickets urgentes têm resposta em 2 horas. Ticket normais, 24 a 48 horas.', category: 'other', views: 890 },
      { id: 2, question: 'Posso anexar ficheiros ao ticket?', answer: 'Sim, pode anexar até 5 ficheiros por ticket, com máximo de 5 MB cada. Formatos aceites: PDF, JPG, PNG, DOCX.', category: 'other', views: 425 },
      { id: 3, question: 'Como sei que o meu ticket foi resolvido?', answer: 'Receberá uma notificação por email e no portal quando o estado do ticket mudar para "Resolvido".', category: 'other', views: 380 },
      { id: 4, question: 'Posso reabrir um ticket fechado?', answer: 'Sim, tem 7 dias após o fecho para reabrir um ticket. Após esse prazo, deverá criar um novo.', category: 'other', views: 210 },
      { id: 5, question: 'O meu ticket foi encerrado sem resolução. O que fazer?', answer: 'Pode reabrir o ticket ou avaliar negativamente para que o supervisor intervenha.', category: 'other', views: 145 }
    ];
    return of(data).pipe(delay(300));
  }

  // ============ AÇÕES ============
  createTicket(payload: NewTicketPayload): Observable<{ success: boolean; message: string; reference?: string }> {
    const catOpt = this.getCategoryOption(payload.category);
    const ref = 'TK-2026-' + String(this.tickets$.value.length + 413).padStart(5, '0');
    const now = new Date();
    const slaDeadline = new Date(now.getTime() + (catOpt?.estimatedHours || 24) * 3600000);

    const newTicket: Ticket = {
      id: Date.now(),
      reference: ref,
      subject: payload.subject,
      description: payload.description,
      category: payload.category,
      status: 'open',
      priority: payload.priority,
      createdAt: now,
      updatedAt: now,
      slaDeadline,
      attachments: payload.attachments,
      tags: payload.tags || [],
      messages: [
        {
          id: 1,
          author: 'João Ferreira',
          authorRole: 'Colaborador',
          isStaff: false,
          message: payload.description,
          date: now,
          attachments: payload.attachments
        }
      ]
    };

    this.tickets$.next([newTicket, ...this.tickets$.value]);
    return of({ success: true, message: 'Ticket criado com sucesso!', reference: ref }).pipe(delay(700));
  }

  addMessage(ticketId: number, message: string): Observable<{ success: boolean; message: string }> {
    const list = this.tickets$.value.map(t => {
      if (t.id === ticketId) {
        return {
          ...t,
          updatedAt: new Date(),
          messages: [...t.messages, {
            id: t.messages.length + 1,
            author: 'João Ferreira',
            authorRole: 'Colaborador',
            isStaff: false,
            message,
            date: new Date()
          }]
        };
      }
      return t;
    });
    this.tickets$.next(list);
    return of({ success: true, message: 'Mensagem enviada.' }).pipe(delay(400));
  }

  closeTicket(id: number): Observable<{ success: boolean; message: string }> {
    const list = this.tickets$.value.map(t => {
      if (t.id === id) {
        return { ...t, status: 'closed' as TicketStatus, closedAt: new Date(), updatedAt: new Date() };
      }
      return t;
    });
    this.tickets$.next(list);
    return of({ success: true, message: 'Ticket fechado.' }).pipe(delay(400));
  }

  rateTicket(id: number, rating: number): Observable<{ success: boolean; message: string }> {
    const list = this.tickets$.value.map(t =>
      t.id === id ? { ...t, satisfactionRating: rating } : t
    );
    this.tickets$.next(list);
    return of({ success: true, message: 'Avaliação registada.' }).pipe(delay(400));
  }
}