import { Component, OnInit, AfterViewInit, ElementRef, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProfessionalProfileService } from '../../../../core/services/professional-profile.service';
import { ProfessionalProfile, CareerProgress } from '../../../../core/models/professional-profile.model';

type HistoryKind = 'promotion' | 'progression' | 'lateral' | 'other';
type HistoryFilter = 'all' | HistoryKind;

@Component({
  selector: 'app-profile-professional',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './professional.html',
  styleUrls: ['./professional.scss']
})
export class ProfileProfessional implements OnInit, AfterViewInit {

  profile: ProfessionalProfile | null = null;
  loading = true;
  error = false;

  // Histórico de carreira: filtro e "ver tudo"
  historyFilter: HistoryFilter = 'all';
  historyExpanded = false;
  readonly historyPreview = 4;

  readonly historyFilters: { key: HistoryFilter; label: string }[] = [
    { key: 'all', label: 'Tudo' },
    { key: 'promotion', label: 'Promoções' },
    { key: 'progression', label: 'Progressões' },
    { key: 'lateral', label: 'Mudanças laterais' },
    { key: 'other', label: 'Ajustes' }
  ];

  // Atalhos para páginas relacionadas
  readonly careerLinks = [
    { label: 'Avaliações de Desempenho', route: '/portal/evaluations', icon: 'bi-clipboard-data' },
    { label: 'Objetivos', route: '/portal/evaluations/objectives', icon: 'bi-bullseye' },
    { label: 'Promoções', route: '/portal/career/promotions', icon: 'bi-graph-up-arrow' },
    { label: 'Progressões', route: '/portal/career/progressions', icon: 'bi-signpost-split' }
  ];

  constructor(
    private service: ProfessionalProfileService,
    private host: ElementRef<HTMLElement>
  ) { }

  ngOnInit(): void {
    this.load();
  }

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

  load(): void {
    this.loading = true;
    this.error = false;
    this.service.getProfessionalProfile().subscribe({
      next: (data) => { this.profile = data; this.loading = false; },
      error: () => { this.error = true; this.loading = false; }
    });
  }

  // ===================================================================
  // Datas e durações
  // ===================================================================
  formatDate(date: Date | string): string {
    return new Date(date).toLocaleDateString('pt-PT', {
      day: '2-digit', month: 'long', year: 'numeric'
    });
  }

  private monthsBetween(from: Date | string, to: Date = new Date()): number {
    const start = new Date(from);
    let months = (to.getFullYear() - start.getFullYear()) * 12 + (to.getMonth() - start.getMonth());
    if (to.getDate() < start.getDate()) months--;
    return Math.max(0, months);
  }

  // Ex.: "3 anos e 2 meses"
  formatDuration(from: Date | string): string {
    const total = this.monthsBetween(from);
    const y = Math.floor(total / 12);
    const m = total % 12;
    const ys = `${y} ${y === 1 ? 'ano' : 'anos'}`;
    const ms = `${m} ${m === 1 ? 'mês' : 'meses'}`;
    if (y === 0 && m === 0) return 'Menos de 1 mês';
    if (y === 0) return ms;
    if (m === 0) return ys;
    return `${ys} e ${ms}`;
  }

  getSeniority(startDate: Date | string): string {
    return this.formatDuration(startDate);
  }

  // Dias até ao próximo aniversário de admissão
  daysToAnniversary(startDate: Date | string): number {
    const start = new Date(startDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const next = new Date(today.getFullYear(), start.getMonth(), start.getDate());
    if (next < today) next.setFullYear(next.getFullYear() + 1);
    return Math.round((next.getTime() - today.getTime()) / 86400000);
  }

  anniversaryLabel(startDate: Date | string): string {
    const days = this.daysToAnniversary(startDate);
    if (days === 0) return 'Hoje';
    if (days === 1) return 'Amanhã';
    return `Em ${days} dias`;
  }

  getInitials(name: string): string {
    return (name || '')
      .split(' ')
      .filter(Boolean)
      .map(p => p.charAt(0))
      .slice(0, 2)
      .join('')
      .toUpperCase();
  }

  // ===================================================================
  // Contrato
  // ===================================================================
  getContractStatusLabel(status: string): string {
    switch ((status || '').toLowerCase()) {
      case 'active': return 'Ativo';
      case 'suspended': return 'Suspenso';
      case 'terminated': return 'Terminado';
      case 'pending': return 'Pendente';
      default: return status ? status.charAt(0).toUpperCase() + status.slice(1) : '—';
    }
  }

  // ===================================================================
  // Histórico de carreira
  // ===================================================================
  private kindOf(item: CareerProgress): HistoryKind {
    switch (item.type) {
      case 'promotion': return 'promotion';
      case 'progression': return 'progression';
      case 'lateral': return 'lateral';
      default: return 'other';
    }
  }

  // Mais recente primeiro
  get history(): CareerProgress[] {
    const list = this.profile?.progressHistory ?? [];
    return [...list].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  get filteredHistory(): CareerProgress[] {
    const list = this.history;
    return this.historyFilter === 'all' ? list : list.filter(i => this.kindOf(i) === this.historyFilter);
  }

  get visibleHistory(): CareerProgress[] {
    const list = this.filteredHistory;
    return this.historyExpanded ? list : list.slice(0, this.historyPreview);
  }

  get hiddenHistoryCount(): number {
    return Math.max(0, this.filteredHistory.length - this.historyPreview);
  }

  countByKind(kind: HistoryFilter): number {
    if (kind === 'all') return this.history.length;
    return this.history.filter(i => this.kindOf(i) === kind).length;
  }

  setHistoryFilter(key: HistoryFilter): void {
    this.historyFilter = key;
    this.historyExpanded = false;
  }

  toggleHistory(): void {
    this.historyExpanded = !this.historyExpanded;
  }

  get lastChange(): CareerProgress | null {
    return this.history[0] ?? null;
  }

  // Tempo na função atual: desde a última alteração de carreira (ou da admissão)
  get timeInPosition(): string {
    if (!this.profile) return '—';
    const from = this.lastChange?.date ?? this.profile.contract.startDate;
    return this.formatDuration(from);
  }

  isCurrent(item: CareerProgress): boolean {
    return !!this.lastChange && item === this.lastChange;
  }

  getProgressIcon(type: string): string {
    switch (type) {
      case 'promotion': return 'bi-arrow-up';
      case 'progression': return 'bi-arrow-right';
      case 'lateral': return 'bi-arrow-left-right';
      default: return 'bi-dot';
    }
  }

  getProgressLabel(type: string): string {
    switch (type) {
      case 'promotion': return 'Promoção';
      case 'progression': return 'Progressão';
      case 'lateral': return 'Mudança lateral';
      default: return 'Ajuste';
    }
  }

  getProgressClass(type: string): string {
    return 'kind-' + this.kindOf({ type } as CareerProgress);
  }
}