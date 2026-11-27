import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { NotificationItem } from '../models/notifications.model';

@Injectable({
  providedIn: 'root'
})
export class NotificationsService {

  private notifications$ = new BehaviorSubject<NotificationItem[]>([
    {
      id: 1,
      title: 'Pedido de férias aprovado',
      message: 'O seu pedido de férias de 10 a 20 de agosto foi aprovado pelo RH.',
      category: 'hr',
      priority: 'high',
      date: new Date('2026-09-14T10:30:00'),
      read: false,
      actionUrl: '/portal/vacation-absence',
      actionLabel: 'Ver detalhes'
    },
    {
      id: 2,
      title: 'Recibo de vencimento disponível',
      message: 'O recibo referente ao mês de agosto já está disponível para consulta.',
      category: 'payroll',
      priority: 'normal',
      date: new Date('2026-09-13T09:15:00'),
      read: false,
      actionUrl: '/portal/salary-payroll',
      actionLabel: 'Consultar'
    },
    {
      id: 3,
      title: 'Formação obrigatória pendente',
      message: 'Conclua o curso "Segurança no Trabalho" até 30/09/2026.',
      category: 'training',
      priority: 'high',
      date: new Date('2026-09-12T14:00:00'),
      read: false,
      actionUrl: '/portal/training',
      actionLabel: 'Iniciar curso'
    },
    {
      id: 4,
      title: 'Manutenção programada do sistema',
      message: 'O sistema estará indisponível no sábado entre as 22h00 e as 23h30.',
      category: 'system',
      priority: 'low',
      date: new Date('2026-09-11T18:45:00'),
      read: true
    },
    {
      id: 5,
      title: 'Novo documento na sua pasta',
      message: 'Foi adicionado um novo documento ao seu dossiê pessoal.',
      category: 'document',
      priority: 'normal',
      date: new Date('2026-09-10T11:20:00'),
      read: true,
      actionUrl: '/portal/documents',
      actionLabel: 'Abrir'
    },
    {
      id: 6,
      title: 'Atualização de dados pessoais',
      message: 'Atualize os seus contactos até 30/09 para garantir que recebe todas as comunicações.',
      category: 'general',
      priority: 'normal',
      date: new Date('2026-09-09T08:00:00'),
      read: true,
      actionUrl: '/portal/my-profile',
      actionLabel: 'Atualizar'
    },
    {
      id: 7,
      title: 'Nova política de teletrabalho',
      message: 'Consulte a nova política de teletrabalho publicada hoje.',
      category: 'hr',
      priority: 'normal',
      date: new Date('2026-09-08T15:30:00'),
      read: true
    },
    {
      id: 8,
      title: 'Avaliação de desempenho agendada',
      message: 'A sua avaliação de desempenho está agendada para 25 de setembro às 10h00.',
      category: 'hr',
      priority: 'high',
      date: new Date('2026-09-07T09:00:00'),
      read: false,
      actionUrl: '/portal/my-profile',
      actionLabel: 'Ver agenda'
    },
    {
      id: 9,
      title: 'Subsídio de alimentação atualizado',
      message: 'O valor do subsídio de alimentação foi atualizado a partir deste mês.',
      category: 'payroll',
      priority: 'normal',
      date: new Date('2026-09-05T12:00:00'),
      read: true,
      actionUrl: '/portal/salary-payroll',
      actionLabel: 'Consultar'
    },
    {
      id: 10,
      title: 'Inscrição em formação opcional',
      message: 'Inscrições abertas para o curso de Excel Avançado.',
      category: 'training',
      priority: 'low',
      date: new Date('2026-09-03T10:00:00'),
      read: true
    }
  ]);

  getNotifications(): Observable<NotificationItem[]> {
    return this.notifications$.asObservable();
  }

  markAsRead(id: number): void {
    const list = this.notifications$.value.map(n =>
      n.id === id ? { ...n, read: true } : n
    );
    this.notifications$.next(list);
  }

  markAllAsRead(): void {
    const list = this.notifications$.value.map(n => ({ ...n, read: true }));
    this.notifications$.next(list);
  }

  delete(id: number): void {
    const list = this.notifications$.value.filter(n => n.id !== id);
    this.notifications$.next(list);
  }

  clearAll(): void {
    this.notifications$.next([]);
  }
}
