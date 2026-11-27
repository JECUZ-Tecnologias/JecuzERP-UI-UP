import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HelpdeskService } from '../../../../core/services/helpdesk.service';
import { Ticket, TicketSummary, TicketStatus } from '../../../../core/models/helpdesk.model';

@Component({
  selector: 'app-helpdesk-mine',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './mine.html',
  styleUrls: ['./mine.scss']
})
export class HelpdeskMine implements OnInit {
  tickets: Ticket[] = [];
  filtered: Ticket[] = [];
  summary!: TicketSummary;
  loading = true;
  viewMode: 'grid' | 'list' = 'grid';
  activeFilter: 'all' | 'open' | 'in-progress' | 'waiting' = 'all';
  selectedTicket: Ticket | null = null;
  newMessage = '';
  toast: { type: 'success' | 'error'; message: string } | null = null;
  private toastTimer: any = null;

  constructor(private service: HelpdeskService) { }

  ngOnInit(): void {
    this.service.getSummary().subscribe(s => this.summary = s);
    this.service.getMyTickets().subscribe(t => {
      this.tickets = t;
      this.applyFilter();
      this.loading = false;
    });
  }

  setView(v: 'grid' | 'list'): void { this.viewMode = v; }
  setFilter(f: typeof this.activeFilter): void { this.activeFilter = f; this.applyFilter(); }
  applyFilter(): void {
    this.filtered = this.activeFilter === 'all' ? this.tickets : this.tickets.filter(t => t.status === this.activeFilter);
  }
  countByStatus(s: TicketStatus): number { return this.tickets.filter(t => t.status === s).length; }

  openDetail(t: Ticket): void { this.selectedTicket = t; this.newMessage = ''; }
  closeDetail(): void { this.selectedTicket = null; this.newMessage = ''; }

  sendMessage(): void {
    if (!this.selectedTicket || !this.newMessage.trim()) return;
    this.service.addMessage(this.selectedTicket.id, this.newMessage).subscribe(res => {
      if (res.success) {
        this.selectedTicket!.messages.push({
          id: this.selectedTicket!.messages.length + 1,
          author: 'João Ferreira',
          authorRole: 'Colaborador',
          isStaff: false,
          message: this.newMessage,
          date: new Date()
        });
        this.newMessage = '';
        this.showToast('success', res.message);
      }
    });
  }

  closeTicket(t: Ticket, ev?: Event): void {
    if (ev) ev.stopPropagation();
    if (!confirm('Fechar o ticket ' + t.reference + '?')) return;
    this.service.closeTicket(t.id).subscribe(res => {
      this.showToast(res.success ? 'success' : 'error', res.message);
      if (res.success) {
        this.tickets = this.tickets.filter(x => x.id !== t.id);
        this.applyFilter();
      }
    });
  }

  formatDate(d: Date | undefined): string {
    if (!d) return '—';
    return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' });
  }
  formatDateTime(d: Date | undefined): string {
    if (!d) return '—';
    return new Date(d).toLocaleString('pt-PT', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
  }
  getDaysLeft(d: Date | undefined): number {
    if (!d) return 0;
    return Math.ceil((new Date(d).getTime() - Date.now()) / 86400000);
  }
  getHoursLeft(d: Date | undefined): number {
    if (!d) return 0;
    return Math.ceil((new Date(d).getTime() - Date.now()) / 3600000);
  }
  getSlaClass(t: Ticket): string {
    const h = this.getHoursLeft(t.slaDeadline);
    if (h < 0) return 'overdue';
    if (h <= 4) return 'critical';
    if (h <= 24) return 'warning';
    return 'ok';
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
    const m: any = { open: 'Aberto', 'in-progress': 'Em progresso', waiting: 'Aguarda você', resolved: 'Resolvido', closed: 'Fechado', cancelled: 'Cancelado' };
    return m[s] || s;
  }
  getStatusIcon(s: string): string {
    const m: any = { open: 'fa-envelope-open', 'in-progress': 'fa-spinner', waiting: 'fa-user-clock', resolved: 'fa-check-circle', closed: 'fa-check-double', cancelled: 'fa-ban' };
    return m[s] || 'fa-circle';
  }
  getPriorityLabel(p: string): string { const m: any = { low: 'Baixa', medium: 'Média', high: 'Alta', urgent: 'Urgente' }; return m[p] || p; }

  private showToast(type: 'success' | 'error', message: string): void {
    this.toast = { type, message };
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toast = null, 4000);
  }
}