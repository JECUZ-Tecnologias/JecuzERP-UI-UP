import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { RequestService } from '../../../../core/services/request.service';
import { SupportRequest } from '../../../../core/models/request.model';

@Component({
  selector: 'app-requests-pending',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './pending.html',
  styleUrls: ['./pending.scss']
})
export class RequestsPending implements OnInit {
  requests: SupportRequest[] = [];
  filtered: SupportRequest[] = [];
  loading = true;
  activePriority: 'all' | 'low' | 'medium' | 'high' | 'urgent' = 'all';
  toast: { type: 'success' | 'error'; message: string } | null = null;
  private toastTimer: any = null;

  constructor(private service: RequestService) { }

  ngOnInit(): void {
    this.service.getPendingRequests().subscribe(r => {
      this.requests = this.sortByUrgency(r);
      this.applyFilter();
      this.loading = false;
    });
  }

  sortByUrgency(list: SupportRequest[]): SupportRequest[] {
    const order: any = { urgent: 0, high: 1, medium: 2, low: 3 };
    return [...list].sort((a, b) => {
      const pDiff = (order[a.priority] ?? 99) - (order[b.priority] ?? 99);
      if (pDiff !== 0) return pDiff;
      const aDue = a.dueDate ? new Date(a.dueDate).getTime() : Infinity;
      const bDue = b.dueDate ? new Date(b.dueDate).getTime() : Infinity;
      return aDue - bDue;
    });
  }

  setPriority(p: typeof this.activePriority): void { this.activePriority = p; this.applyFilter(); }
  applyFilter(): void {
    this.filtered = this.activePriority === 'all'
      ? this.requests
      : this.requests.filter(r => r.priority === this.activePriority);
  }

  countByPriority(p: string): number { return this.requests.filter(r => r.priority === p).length; }

  cancelRequest(r: SupportRequest): void {
    if (!confirm('Cancelar o pedido ' + r.reference + '?')) return;
    this.service.cancelRequest(r.id).subscribe(res => {
      this.showToast(res.success ? 'success' : 'error', res.message);
      if (res.success) {
        this.requests = this.requests.filter(x => x.id !== r.id);
        this.applyFilter();
      }
    });
  }

  formatDate(d: Date | string | undefined): string {
    if (!d) return '—';
    return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' });
  }
  getDaysLeft(due: Date | undefined): number {
    if (!due) return 0;
    return Math.ceil((new Date(due).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
  }
  getDaysSinceCreated(d: Date): number {
    return Math.floor((Date.now() - new Date(d).getTime()) / (1000 * 60 * 60 * 24));
  }
  getUrgencyClass(r: SupportRequest): string {
    const days = this.getDaysLeft(r.dueDate);
    if (days < 0) return 'overdue';
    if (days <= 2) return 'critical';
    if (days <= 5) return 'warning';
    return 'normal';
  }
  getTypeLabel(t: string): string {
    const m: any = { vacation: 'Férias', leave: 'Licença', advance: 'Adiantamento', document: 'Documento', certificate: 'Certificado', declaration: 'Declaração', 'data-change': 'Alteração', reimbursement: 'Reembolso', equipment: 'Equipamento', training: 'Formação', schedule: 'Horário', other: 'Outro' };
    return m[t] || t;
  }
  getTypeIcon(t: string): string {
    const m: any = { vacation: 'fa-umbrella-beach', leave: 'fa-baby', advance: 'fa-hand-holding-usd', document: 'fa-file-alt', certificate: 'fa-certificate', declaration: 'fa-file-signature', 'data-change': 'fa-user-edit', reimbursement: 'fa-receipt', equipment: 'fa-laptop', training: 'fa-graduation-cap', schedule: 'fa-clock', other: 'fa-ellipsis-h' };
    return m[t] || 'fa-file';
  }
  getPriorityLabel(p: string): string { const m: any = { low: 'Baixa', medium: 'Média', high: 'Alta', urgent: 'Urgente' }; return m[p] || p; }

  private showToast(type: 'success' | 'error', message: string): void {
    this.toast = { type, message };
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toast = null, 4000);
  }
}