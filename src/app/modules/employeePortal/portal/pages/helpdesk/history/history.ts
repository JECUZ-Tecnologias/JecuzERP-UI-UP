import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HelpdeskService } from '../../../../core/services/helpdesk.service';
import { Ticket, TicketStatus } from '../../../../core/models/helpdesk.model';

@Component({
  selector: 'app-helpdesk-history',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './history.html',
  styleUrls: ['./history.scss']
})
export class HelpdeskHistory implements OnInit {
  tickets: Ticket[] = [];
  filtered: Ticket[] = [];
  loading = true;
  viewMode: 'grid' | 'list' = 'list';
  activeFilter: 'all' | 'resolved' | 'closed' | 'cancelled' = 'all';
  selectedTicket: Ticket | null = null;
  ratingHover = 0;

  constructor(private service: HelpdeskService) { }

  ngOnInit(): void {
    this.service.getHistoryTickets().subscribe(t => {
      this.tickets = [...t].sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
      this.applyFilter();
      this.loading = false;
    });
  }

  setView(v: 'grid' | 'list'): void { this.viewMode = v; }
  setFilter(f: typeof this.activeFilter): void { this.activeFilter = f; this.applyFilter(); }
  applyFilter(): void { this.filtered = this.activeFilter === 'all' ? this.tickets : this.tickets.filter(t => t.status === this.activeFilter); }
  countByStatus(s: TicketStatus): number { return this.tickets.filter(t => t.status === s).length; }

  get avgResolutionDays(): number {
    const resolved = this.tickets.filter(t => t.resolvedAt);
    if (!resolved.length) return 0;
    const total = resolved.reduce((sum, t) => sum + Math.ceil((new Date(t.resolvedAt!).getTime() - new Date(t.createdAt).getTime()) / 86400000), 0);
    return Math.round(total / resolved.length);
  }
  get avgRating(): number {
    const rated = this.tickets.filter(t => t.satisfactionRating);
    if (!rated.length) return 0;
    return Math.round((rated.reduce((sum, t) => sum + (t.satisfactionRating || 0), 0) / rated.length) * 10) / 10;
  }

  openDetail(t: Ticket): void { this.selectedTicket = t; }
  closeDetail(): void { this.selectedTicket = null; this.ratingHover = 0; }

  rate(rating: number): void {
    if (!this.selectedTicket) return;
    this.service.rateTicket(this.selectedTicket.id, rating).subscribe(() => {
      this.selectedTicket!.satisfactionRating = rating;
    });
  }

  getResolutionDays(t: Ticket): number {
    if (!t.resolvedAt) return 0;
    return Math.ceil((new Date(t.resolvedAt).getTime() - new Date(t.createdAt).getTime()) / 86400000);
  }

  formatDate(d: Date | undefined): string {
    if (!d) return '—';
    return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' });
  }
  getCategoryLabel(c: string): string {
    const m: any = { hr: 'RH', it: 'TI', finance: 'Financeiro', payroll: 'Processamento', benefits: 'Benefícios', facilities: 'Instalações', training: 'Formação', other: 'Outro' };
    return m[c] || c;
  }
  getCategoryIcon(c: string): string {
    const m: any = { hr: 'fa-user-tie', it: 'fa-laptop-code', finance: 'fa-money-bill-wave', payroll: 'fa-file-invoice-dollar', benefits: 'fa-gift', facilities: 'fa-building', training: 'fa-graduation-cap', other: 'fa-ellipsis-h' };
    return m[c] || 'fa-file';
  }
  getStatusLabel(s: string): string {
    const m: any = { resolved: 'Resolvido', closed: 'Fechado', cancelled: 'Cancelado' };
    return m[s] || s;
  }
  getStatusIcon(s: string): string {
    const m: any = { resolved: 'fa-check-circle', closed: 'fa-check-double', cancelled: 'fa-ban' };
    return m[s] || 'fa-circle';
  }
  getPriorityLabel(p: string): string { const m: any = { low: 'Baixa', medium: 'Média', high: 'Alta', urgent: 'Urgente' }; return m[p] || p; }
}