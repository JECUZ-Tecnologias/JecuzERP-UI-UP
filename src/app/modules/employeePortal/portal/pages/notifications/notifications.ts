import { Component, OnInit, OnDestroy, AfterViewInit, ElementRef, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { NotificationsService } from '../../../core/services/notifications.service';
import { NotificationItem, NotificationCategory } from '../../../core/models/notifications.model';

type FilterKey = 'all' | 'unread' | 'urgent' | NotificationCategory;

interface NotificationGroup {
  label: string;
  items: NotificationItem[];
}

// Cada categoria usa uma classe de cor da paleta (ver notifications.scss)
const CATEGORY_META: Record<string, { label: string; icon: string; cls: string }> = {
  hr: { label: 'RH', icon: 'bi-person-badge', cls: 'cat-hr' },
  payroll: { label: 'Salários', icon: 'bi-cash-stack', cls: 'cat-payroll' },
  training: { label: 'Formação', icon: 'bi-mortarboard', cls: 'cat-training' },
  document: { label: 'Documentos', icon: 'bi-file-earmark-text', cls: 'cat-document' },
  system: { label: 'Sistema', icon: 'bi-gear', cls: 'cat-system' },
  general: { label: 'Geral', icon: 'bi-info-circle', cls: 'cat-general' }
};

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './notifications.html',
  styleUrls: ['./notifications.scss']
})
export class Notifications implements OnInit, AfterViewInit, OnDestroy {

  notifications: NotificationItem[] = [];
  filtered: NotificationItem[] = [];
  groups: NotificationGroup[] = [];

  activeFilter: FilterKey = 'all';
  searchTerm = '';
  loading = true;

  // Paginação ("Mostrar mais")
  readonly pageSize = 10;
  visibleCount = this.pageSize;

  private sub?: Subscription;

  filters: { key: FilterKey; label: string; icon: string }[] = [
    { key: 'all', label: 'Todas', icon: 'bi-list-ul' },
    { key: 'unread', label: 'Não lidas', icon: 'bi-envelope' },
    { key: 'urgent', label: 'Urgentes', icon: 'bi-exclamation-circle' },
    { key: 'hr', label: 'RH', icon: 'bi-person-badge' },
    { key: 'payroll', label: 'Salários', icon: 'bi-cash-stack' },
    { key: 'training', label: 'Formação', icon: 'bi-mortarboard' },
    { key: 'document', label: 'Documentos', icon: 'bi-file-earmark-text' },
    { key: 'system', label: 'Sistema', icon: 'bi-gear' },
    { key: 'general', label: 'Geral', icon: 'bi-info-circle' }
  ];

  constructor(
    private notificationsService: NotificationsService,
    private host: ElementRef<HTMLElement>
  ) { }

  ngAfterViewInit(): void {
    this.removeShellGutters();
  }

  // Mede o padding do contentor do layout e anula-o (fundo a 100% da largura e altura)
  @HostListener('window:resize')
  removeShellGutters(): void {
    const host = this.host.nativeElement;
    const sides: [string, string][] = [
      ['top', '--pad-t'],
      ['right', '--pad-r'],
      ['bottom', '--pad-b'],
      ['left', '--pad-l']
    ];

    for (const [side, prop] of sides) {
      let el = host.parentElement;
      let value = 0;
      while (el && el !== document.body) {
        const v = parseFloat(getComputedStyle(el).getPropertyValue(`padding-${side}`)) || 0;
        if (v > 0) {
          value = v;
          break;
        }
        el = el.parentElement;
      }
      host.style.setProperty(prop, `${value}px`);
    }
  }

  ngOnInit(): void {
    this.sub = this.notificationsService.getNotifications().subscribe(list => {
      this.notifications = list;
      this.loading = false;
      this.applyFilters();
    });
  }

  ngOnDestroy(): void { this.sub?.unsubscribe(); }

  // ===================================================================
  // Filtros e pesquisa
  // ===================================================================
  setFilter(filter: FilterKey): void {
    this.activeFilter = filter;
    this.visibleCount = this.pageSize;
    this.applyFilters();
  }

  onSearch(): void {
    this.visibleCount = this.pageSize;
    this.applyFilters();
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.onSearch();
  }

  resetFilters(): void {
    this.searchTerm = '';
    this.activeFilter = 'all';
    this.visibleCount = this.pageSize;
    this.applyFilters();
  }

  get hasActiveFilters(): boolean {
    return this.activeFilter !== 'all' || this.searchTerm.trim().length > 0;
  }

  applyFilters(): void {
    let list = [...this.notifications];

    if (this.activeFilter === 'unread') list = list.filter(n => !n.read);
    else if (this.activeFilter === 'urgent') list = list.filter(n => n.priority === 'high');
    else if (this.activeFilter !== 'all') list = list.filter(n => n.category === this.activeFilter);

    const term = this.normalize(this.searchTerm.trim());
    if (term) {
      list = list.filter(n =>
        this.normalize(n.title).includes(term) ||
        this.normalize(n.message).includes(term) ||
        this.normalize(this.getCategoryLabel(n.category)).includes(term)
      );
    }

    list.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    this.filtered = list;
    this.buildGroups();
  }

  // Ignora maiúsculas e acentos na pesquisa
  private normalize(value: string): string {
    return (value || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  }

  // ===================================================================
  // Agrupamento por data
  // ===================================================================
  get hasMore(): boolean { return this.filtered.length > this.visibleCount; }

  get remaining(): number { return Math.max(0, this.filtered.length - this.visibleCount); }

  showMore(): void {
    this.visibleCount += this.pageSize;
    this.buildGroups();
  }

  private buildGroups(): void {
    const visible = this.filtered.slice(0, this.visibleCount);
    const map = new Map<string, NotificationItem[]>();

    for (const n of visible) {
      const label = this.getGroupLabel(n.date);
      if (!map.has(label)) map.set(label, []);
      map.get(label)!.push(n);
    }

    this.groups = Array.from(map, ([label, items]) => ({ label, items }));
  }

  private getGroupLabel(date: Date | string): string {
    const d = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const day = new Date(d);
    day.setHours(0, 0, 0, 0);

    const diff = Math.round((today.getTime() - day.getTime()) / 86400000);
    if (diff <= 0) return 'Hoje';
    if (diff === 1) return 'Ontem';
    if (diff < 7) return 'Esta semana';
    if (diff < 30) return 'Este mês';
    return 'Anteriores';
  }

  // ===================================================================
  // Contadores / resumo
  // ===================================================================
  get unreadCount(): number { return this.notifications.filter(n => !n.read).length; }

  get urgentCount(): number {
    return this.notifications.filter(n => n.priority === 'high' && !n.read).length;
  }

  get todayCount(): number {
    return this.notifications.filter(n => this.getGroupLabel(n.date) === 'Hoje').length;
  }

  countByCategory(cat: NotificationCategory): number {
    return this.notifications.filter(n => n.category === cat).length;
  }

  // Contador a mostrar em cada chip de filtro
  filterCount(key: FilterKey): number | null {
    switch (key) {
      case 'all': return this.notifications.length;
      case 'unread': return this.unreadCount;
      case 'urgent': return this.notifications.filter(n => n.priority === 'high').length;
      default: return this.countByCategory(key as NotificationCategory);
    }
  }

  // ===================================================================
  // Ações
  // ===================================================================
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

  trackById(_: number, n: NotificationItem): string | number { return n.id; }

  // ===================================================================
  // Apresentação
  // ===================================================================
  getCategoryIcon(cat: NotificationCategory): string {
    return (CATEGORY_META[cat] ?? CATEGORY_META['general']).icon;
  }

  getCategoryLabel(cat: NotificationCategory): string {
    return (CATEGORY_META[cat] ?? CATEGORY_META['general']).label;
  }

  getCategoryClass(cat: NotificationCategory): string {
    return (CATEGORY_META[cat] ?? CATEGORY_META['general']).cls;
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

  // Data completa para o tooltip (ex.: "26 de novembro de 2026, 09:15")
  formatFull(date: Date): string {
    return new Date(date).toLocaleString('pt-PT', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}