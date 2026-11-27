import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CommunicationService } from '../../../../core/services/communication.service';
import { Announcement, AnnouncementCategory, AnnouncementPriority } from '../../../../core/models/communication.model';

@Component({
  selector: 'app-communication-announcements',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './announcements.html',
  styleUrls: ['./announcements.scss']
})
export class CommunicationAnnouncements implements OnInit {
  announcements: Announcement[] = [];
  filtered: Announcement[] = [];
  loading = true;
  searchTerm = '';
  activeFilter: 'all' | 'unread' | AnnouncementCategory = 'all';
  expandedId: number | null = null;

  categories: { key: 'all' | 'unread' | AnnouncementCategory; label: string; icon: string }[] = [
    { key: 'all',      label: 'Todos',       icon: 'fa-list' },
    { key: 'unread',   label: 'Não lidos',   icon: 'fa-envelope' },
    { key: 'hr',       label: 'RH',          icon: 'fa-user-tie' },
    { key: 'it',       label: 'TI',          icon: 'fa-laptop-code' },
    { key: 'finance',  label: 'Financeiro',  icon: 'fa-money-bill-wave' },
    { key: 'general',  label: 'Geral',       icon: 'fa-info-circle' },
    { key: 'urgent',   label: 'Urgentes',    icon: 'fa-exclamation-triangle' },
    { key: 'event',    label: 'Eventos',     icon: 'fa-calendar' }
  ];

  constructor(private service: CommunicationService) { }

  ngOnInit(): void {
    this.service.getAnnouncements().subscribe(a => {
      this.announcements = a.sort((x, y) => {
        if (x.isPinned && !y.isPinned) return -1;
        if (!x.isPinned && y.isPinned) return 1;
        return new Date(y.publishedAt).getTime() - new Date(x.publishedAt).getTime();
      });
      this.applyFilter();
      this.loading = false;
    });
  }

  get unreadCount(): number { return this.announcements.filter(a => !a.isRead).length; }

  setFilter(f: 'all' | 'unread' | AnnouncementCategory): void { this.activeFilter = f; this.applyFilter(); }
  onSearch(): void { this.applyFilter(); }

  applyFilter(): void {
    let list = [...this.announcements];
    if (this.activeFilter === 'unread') list = list.filter(a => !a.isRead);
    else if (this.activeFilter !== 'all') list = list.filter(a => a.category === this.activeFilter);
    if (this.searchTerm.trim()) {
      const t = this.searchTerm.toLowerCase();
      list = list.filter(a => a.title.toLowerCase().includes(t) || a.content.toLowerCase().includes(t));
    }
    this.filtered = list;
  }

  countByFilter(f: string): number {
    if (f === 'unread') return this.unreadCount;
    return this.announcements.filter(a => a.category === f).length;
  }

  toggleExpand(a: Announcement): void {
    this.expandedId = this.expandedId === a.id ? null : a.id;
    if (this.expandedId === a.id && !a.isRead) {
      this.service.markAnnouncementAsRead(a.id);
    }
  }
  isExpanded(a: Announcement): boolean { return this.expandedId === a.id; }

  markAllAsRead(): void { this.service.markAllAnnouncementsAsRead(); }

  formatDate(d: Date): string {
    const date = new Date(d);
    const now = new Date();
    const diffH = Math.floor((now.getTime() - date.getTime()) / 3600000);
    if (diffH < 1) return 'agora mesmo';
    if (diffH < 24) return `há ${diffH}h`;
    const diffD = Math.floor(diffH / 24);
    if (diffD === 1) return 'ontem';
    if (diffD < 7) return `há ${diffD} dias`;
    return date.toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  getCategoryLabel(c: string): string {
    const m: any = { hr: 'RH', it: 'TI', finance: 'Financeiro', general: 'Geral', urgent: 'Urgente', event: 'Evento' };
    return m[c] || c;
  }
  getCategoryIcon(c: string): string {
    const m: any = { hr: 'fa-user-tie', it: 'fa-laptop-code', finance: 'fa-money-bill-wave', general: 'fa-info-circle', urgent: 'fa-exclamation-triangle', event: 'fa-calendar' };
    return m[c] || 'fa-info-circle';
  }
  getPriorityColor(p: string): string {
    const m: any = { low: '#64748b', normal: '#0b3ba3', high: '#ea580c', urgent: '#dc2626' };
    return m[p] || '#64748b';
  }
  getPriorityLabel(p: string): string {
    const m: any = { low: 'Baixa', normal: 'Normal', high: 'Alta', urgent: 'Urgente' };
    return m[p] || p;
  }
}