import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { NewsItem, EventItem, QuickLink, Announcement, CalendarEvent } from '../models/staff-website.models';

@Injectable({
  providedIn: 'root'
})
export class StaffWebsiteService {

  constructor() { }

  getQuickLinks(): Observable<QuickLink[]> {
    return of([
      { label: 'Portal do Colaborador', icon: 'portal', route: '/portal', color: '#0b3ba3' },
      { label: 'Email Corporativo', icon: 'email', route: '/email', color: '#ea580c' },
      { label: 'Suporte TI', icon: 'ti', route: '/helpdesk', color: '#0891b2' },
      { label: 'Documentos', icon: 'docs', route: '/portal/documents', color: '#7c3aed' },
      { label: 'Formações', icon: 'training', route: '/portal/training', color: '#16a34a' },
      { label: 'Benefícios', icon: 'benefits', route: '/portal/benefits', color: '#d97706' }
    ]);
  }

  getNews(): Observable<NewsItem[]> {
    return of([
      {
        id: 1,
        title: 'Nova política de trabalho híbrido',
        summary: 'A partir de setembro, o regime híbrido será adotado para todas as equipas administrativas.',
        date: new Date('2026-08-20'),
        category: 'Recursos Humanos',
        imageUrl: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&q=80'
      },
      {
        id: 2,
        title: 'Atualização do sistema de gestão documental',
        summary: 'A nova versão da plataforma de documentos já está disponível com melhorias de segurança.',
        date: new Date('2026-08-18'),
        category: 'Tecnologia',
        imageUrl: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80'
      },
      {
        id: 3,
        title: 'Resultados do inquérito de clima organizacional',
        summary: 'Participação recorde! Veja os principais resultados e ações de melhoria.',
        date: new Date('2026-08-15'),
        category: 'Comunicação',
        imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80'
      },
      {
        id: 4,
        title: 'Novo programa de benefícios flexíveis',
        summary: 'Os colaboradores podem agora escolher entre várias opções de benefícios.',
        date: new Date('2026-08-10'),
        category: 'Benefícios',
        imageUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&q=80'
      },
      {
        id: 5,
        title: 'Workshop de Liderança e Inovação',
        summary: 'Inscrições abertas para o workshop que decorrerá em setembro.',
        date: new Date('2026-08-05'),
        category: 'Formação',
        imageUrl: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80'
      }
    ]);
  }

  getAnnouncements(): Observable<Announcement[]> {
    return of([
      { id: 1, message: '⚠️ Manutenção programada do servidor no próximo sábado às 22h00.' },
      { id: 2, message: '📢 Lembrete: atualizem os vossos dados pessoais até 31/08.' },
      { id: 3, message: '🎉 Confraternização de fim de ano marcada para 15/12.' }
    ]);
  }

  getUpcomingEvents(): Observable<EventItem[]> {
    return of([
      {
        id: 1,
        title: 'Reunião Geral Trimestral',
        date: new Date('2026-09-05'),
        location: 'Auditório Principal',
        type: 'meeting',
        imageUrl: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&q=80'
      },
      {
        id: 2,
        title: 'Formação: Segurança no Trabalho',
        date: new Date('2026-09-10'),
        location: 'Sala de Formação 2',
        type: 'training',
        imageUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80'
      },
      {
        id: 3,
        title: 'Prazo entrega relatório mensal',
        date: new Date('2026-08-31'),
        location: 'Online',
        type: 'deadline',
        imageUrl: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80'
      },
      {
        id: 4,
        title: 'Confraternização de Fim de Ano',
        date: new Date('2026-12-15'),
        location: 'Espaço de Eventos',
        type: 'meeting',
        imageUrl: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80'
      }
    ]);
  }

  getCalendarEvents(): Observable<CalendarEvent[]> {
    return of([
      { date: new Date('2026-09-05'), title: 'Reunião Geral', type: 'meeting' },
      { date: new Date('2026-09-10'), title: 'Formação', type: 'training' },
      { date: new Date('2026-08-31'), title: 'Entrega Relatório', type: 'deadline' },
      { date: new Date('2026-12-15'), title: 'Confraternização', type: 'meeting' }
    ]);
  }
}
