import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CommunicationService } from '../../../../core/services/communication.service';
import { CompanyEvent, EventType } from '../../../../core/models/communication.model';

@Component({
  selector: 'app-communication-events',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './events.html',
  styleUrls: ['./events.scss']
})
export class CommunicationEvents implements OnInit {
  events: CompanyEvent[] = [];
  filtered: CompanyEvent[] = [];
  upcoming: CompanyEvent[] = [];
  past: CompanyEvent[] = [];
  loading = true;
  searchTerm = '';
  activeFilter: 'upcoming' | 'past' | 'all' = 'upcoming';
  typeFilter: 'all' | EventType = 'all';
  toast: { type: 'success' | 'error'; message: string } | null = null;
  private toastTimer: any = null;

  types: { key: 'all' | EventType; label: string; icon: string }[] = [
    { key: 'all',         label: 'Todos',        icon: 'fa-th-large' },
    { key: 'meeting',     label: 'Reuniões',     icon: 'fa-users' },
    { key: 'training',    label: 'Formações',    icon: 'fa-graduation-cap' },
    { key: 'workshop',    label: 'Workshops',    icon: 'fa-tools' },
    { key: 'conference',  label: 'Conferências', icon: 'fa-microphone' },
    { key: 'celebration', label: 'Celebrações',  icon: 'fa-glass-cheers' },
    { key: 'other',       label: 'Outros',       icon: 'fa-calendar' }
  ];

  constructor(private service: CommunicationService) { }

  ngOnInit(): void {
    this.service.getEvents().subscribe(list => {
      this.events = list;
      this.upcoming = list.filter(e => e.status === 'upcoming').sort(
        (a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
      );
      this.past = list.filter(e => e.status === 'past').sort(
        (a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
      );
      this.applyFilter();
      this.loading = false;
    });
  }

  setTimeFilter(f: 'upcoming' | 'past' | 'all'): void {
    this.activeFilter = f;
    this.applyFilter();
  }

  setTypeFilter(t: 'all' | EventType): void {
    this.typeFilter = t;
    this.applyFilter();
  }

  onSearch(): void { this.applyFilter(); }

  applyFilter(): void {
    let list: CompanyEvent[];
    if (this.activeFilter === 'upcoming') list = [...this.upcoming];
    else if (this.activeFilter === 'past') list = [...this.past];
    else list = [...this.events];

    if (this.typeFilter !== 'all') list = list.filter(e => e.type === this.typeFilter);
    if (this.searchTerm.trim()) {
      const t = this.searchTerm.toLowerCase();
      list = list.filter(e =>
        e.title.toLowerCase().includes(t) ||
        e.description.toLowerCase().includes(t) ||
        e.location.toLowerCase().includes(t)
      );
    }
    this.filtered = list;
  }

  countByType(t: EventType): number {
    const source = this.activeFilter === 'upcoming' ? this.upcoming
      : this.activeFilter === 'past' ? this.past
      : this.events;
    return source.filter(e => e.type === t).length;
  }

  get upcomingCount(): number { return this.upcoming.length; }
  get registeredCount(): number { return this.events.filter(e => e.isRegistered).length; }
  get pastCount(): number { return this.past.length; }

  register(e: CompanyEvent, ev?: Event): void {
    if (ev) ev.stopPropagation();
    if (e.isRegistered) return;
    this.service.registerForEvent(e.id).subscribe(res => {
      if (res.success) {
        e.isRegistered = true;
        e.attendeesCount++;
        this.showToast('success', 'Inscrição confirmada em "' + e.title + '"');
      }
    });
  }

  unregister(e: CompanyEvent, ev?: Event): void {
    if (ev) ev.stopPropagation();
    if (!e.isRegistered) return;
    if (!confirm('Cancelar inscrição em "' + e.title + '"?')) return;
    this.service.unregisterFromEvent(e.id).subscribe(res => {
      if (res.success) {
        e.isRegistered = false;
        e.attendeesCount = Math.max(0, e.attendeesCount - 1);
        this.showToast('success', 'Inscrição cancelada.');
      }
    });
  }

  getDaysUntil(d: Date): number {
    return Math.ceil((new Date(d).getTime() - Date.now()) / 86400000);
  }

  getMonthAbbr(d: Date): string {
    return new Date(d).toLocaleDateString('pt-PT', { month: 'short' }).toUpperCase().replace('.', '');
  }

  formatDateRange(start: Date, end: Date): string {
    const s = new Date(start);
    const e = new Date(end);
    const sameDay = s.toDateString() === e.toDateString();
    const fmt = (dt: Date, withTime = true) => dt.toLocaleDateString('pt-PT', {
      day: '2-digit', month: 'short', year: 'numeric',
      ...(withTime ? { hour: '2-digit', minute: '2-digit' } : {})
    });
    if (sameDay) return fmt(s);
    return fmt(s) + ' → ' + fmt(e);
  }

  getTypeLabel(t: string): string {
    const m: any = { meeting: 'Reunião', training: 'Formação', workshop: 'Workshop', conference: 'Conferência', celebration: 'Celebração', other: 'Outro' };
    return m[t] || t;
  }
  getTypeIcon(t: string): string {
    const m: any = { meeting: 'fa-users', training: 'fa-graduation-cap', workshop: 'fa-tools', conference: 'fa-microphone', celebration: 'fa-glass-cheers', other: 'fa-calendar' };
    return m[t] || 'fa-calendar';
  }
  getTypeColor(t: string): string {
    const m: any = { meeting: '#0b3ba3', training: '#7c3aed', workshop: '#0891b2', conference: '#ea580c', celebration: '#db2777', other: '#64748b' };
    return m[t] || '#64748b';
  }
  getStatusLabel(s: string): string {
    const m: any = { upcoming: 'Próximo', ongoing: 'A decorrer', past: 'Passado', cancelled: 'Cancelado' };
    return m[s] || s;
  }
  getOccupancyPercent(e: CompanyEvent): number {
    if (!e.maxAttendees) return 0;
    return Math.min(100, (e.attendeesCount / e.maxAttendees) * 100);
  }
  getOccupancyColor(e: CompanyEvent): string {
    const p = this.getOccupancyPercent(e);
    if (p >= 90) return '#dc2626';
    if (p >= 70) return '#ea580c';
    return '#16a34a';
  }

  private showToast(type: 'success' | 'error', message: string): void {
    this.toast = { type, message };
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toast = null, 3500);
  }
}