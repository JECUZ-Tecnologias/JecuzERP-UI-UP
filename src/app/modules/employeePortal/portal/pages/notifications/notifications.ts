import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { NotificationsService } from '../../../core/services/notifications.service';
import { NotificationItem, NotificationCategory } from '../../../core/models/notifications.model';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './notifications.html',
  styleUrls: ['./notifications.scss']
})
export class Notifications implements OnInit, OnDestroy {

  notifications: NotificationItem[] = [];
  filtered: NotificationItem[] = [];
  activeFilter: 'all' | 'unread' | NotificationCategory = 'all';
  searchTerm = '';
  private sub?: Subscription;

  filters: { key: 'all' | 'unread' | NotificationCategory; label: string; icon: string }[] = [
    { key: 'all', label: 'Todas', icon: 'fa-list' },
    { key: 'unread', label: 'Não lidas', icon: 'fa-envelope' },
    { key: 'hr', label: 'RH', icon: 'fa-user-tie' },
    { key: 'payroll', label: 'Salários', icon: 'fa-money-bill-wave' },
    { key: 'training', label: 'Formação', icon: 'fa-graduation-cap' },
    { key: 'document', label: 'Documentos', icon: 'fa-file-alt' },
    { key: 'system', label: 'Sistema', icon: 'fa-cog' },
    { key: 'general', label: 'Geral', icon: 'fa-info-circle' }
  ];

  constructor(private notificationsService: NotificationsService) { }

  ngOnInit(): void {
    this.sub = this.notificationsService.getNotifications().subscribe(list => {
      this.notifications = list;
      this.applyFilters();
    });
  }

  ngOnDestroy(): void { this.sub?.unsubscribe(); }

  setFilter(filter: 'all' | 'unread' | NotificationCategory): void {
    this.activeFilter = filter;
    this.applyFilters();
  }

  onSearch(): void { this.applyFilters(); }

  applyFilters(): void {
    let list = [...this.notifications];
    if (this.activeFilter === 'unread') list = list.filter(n => !n.read);
    else if (this.activeFilter !== 'all') list = list.filter(n => n.category === this.activeFilter);
    if (this.searchTerm.trim()) {
      const term = this.searchTerm.toLowerCase();
      list = list.filter(n => n.title.toLowerCase().includes(term) || n.message.toLowerCase().includes(term));
    }
    list.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    this.filtered = list;
  }

  get unreadCount(): number { return this.notifications.filter(n => !n.read).length; }

  countByCategory(cat: NotificationCategory): number {
    return this.notifications.filter(n => n.category === cat).length;
  }

  markAsRead(n: NotificationItem): void {
    if (!n.read) this.notificationsService.markAsRead(n.id);
  }

  markAllAsRead(): void { this.notificationsService.markAllAsRead(); }

  delete(n: NotificationItem, event: Event): void {
    event.stopPropagation();
    this.notificationsService.delete(n.id);
  }

  clearAll(): void {
    if (confirm('Tem a certeza que deseja eliminar todas as notificações?')) {
      this.notificationsService.clearAll();
    }
  }

  getCategoryIcon(cat: NotificationCategory): string {
    switch (cat) {
      case 'hr': return 'fa-user-tie';
      case 'payroll': return 'fa-money-bill-wave';
      case 'training': return 'fa-graduation-cap';
      case 'document': return 'fa-file-alt';
      case 'system': return 'fa-cog';
      default: return 'fa-info-circle';
    }
  }

  getCategoryColor(cat: NotificationCategory): string {
    switch (cat) {
      case 'hr': return '#0b3ba3';
      case 'payroll': return '#16a34a';
      case 'training': return '#7c3aed';
      case 'document': return '#0891b2';
      case 'system': return '#64748b';
      default: return '#f59e0b';
    }
  }

  formatRelative(date: Date): string {
    const now = new Date();
    const diffMs = now.getTime() - new Date(date).getTime();
    const minutes = Math.floor(diffMs / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    if (minutes < 1) return 'agora mesmo';
    if (minutes < 60) return `há ${minutes} min`;
    if (hours < 24) return `há ${hours} h`;
    if (days === 1) return 'ontem';
    if (days < 7) return `há ${days} dias`;
    return new Date(date).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' });
  }
}
