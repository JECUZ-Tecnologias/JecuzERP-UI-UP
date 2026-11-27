import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { RequestService } from '../../../../core/services/request.service';
import { SupportRequest, RequestSummary, RequestStatus } from '../../../../core/models/request.model';

@Component({
  selector: 'app-requests-ongoing',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './ongoing.html',
  styleUrls: ['./ongoing.scss']
})
export class RequestsOngoing implements OnInit {
  requests: SupportRequest[] = [];
  filtered: SupportRequest[] = [];
  summary!: RequestSummary;
  loading = true;
  viewMode: 'list' | 'grid' = 'grid';
  activeFilter: 'all' | 'pending' | 'in-review' | 'approved' = 'all';
  selectedRequest: SupportRequest | null = null;
  toast: { type: 'success' | 'error'; message: string } | null = null;
  private toastTimer: any = null;

  constructor(private service: RequestService) { }

  ngOnInit(): void {
    this.service.getOngoingRequests().subscribe(r => { this.requests = r; this.applyFilter(); this.loading = false; });
    this.service.getSummary().subscribe(s => this.summary = s);
  }

  setView(v: 'list' | 'grid'): void { this.viewMode = v; }
  setFilter(f: typeof this.activeFilter): void { this.activeFilter = f; this.applyFilter(); }
  applyFilter(): void { this.filtered = this.activeFilter === 'all' ? this.requests : this.requests.filter(r => r.status === this.activeFilter); }
  countByStatus(s: RequestStatus): number { return this.requests.filter(r => r.status === s).length; }

  openDetail(r: SupportRequest): void { this.selectedRequest = r; }
  closeDetail(): void { this.selectedRequest = null; }

  cancelRequest(r: SupportRequest, ev: Event): void {
    ev.stopPropagation();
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
  getTypeLabel(t: string): string {
    const m: any = { vacation: 'Férias', leave: 'Licença', advance: 'Adiantamento', document: 'Documento', certificate: 'Certificado', declaration: 'Declaração', 'data-change': 'Alteração', reimbursement: 'Reembolso', equipment: 'Equipamento', training: 'Formação', schedule: 'Horário', other: 'Outro' };
    return m[t] || t;
  }
  getTypeIcon(t: string): string {
    const m: any = { vacation: 'fa-umbrella-beach', leave: 'fa-baby', advance: 'fa-hand-holding-usd', document: 'fa-file-alt', certificate: 'fa-certificate', declaration: 'fa-file-signature', 'data-change': 'fa-user-edit', reimbursement: 'fa-receipt', equipment: 'fa-laptop', training: 'fa-graduation-cap', schedule: 'fa-clock', other: 'fa-ellipsis-h' };
    return m[t] || 'fa-file';
  }
  getStatusLabel(s: string): string {
    const m: any = { draft: 'Rascunho', pending: 'Pendente', 'in-review': 'Em análise', approved: 'Aprovado', rejected: 'Rejeitado', completed: 'Concluído', cancelled: 'Cancelado' };
    return m[s] || s;
  }
  getStatusIcon(s: string): string {
    const m: any = { draft: 'fa-file', pending: 'fa-clock', 'in-review': 'fa-search', approved: 'fa-check-circle', rejected: 'fa-times-circle', completed: 'fa-check-double', cancelled: 'fa-ban' };
    return m[s] || 'fa-circle';
  }
  getPriorityLabel(p: string): string { const m: any = { low: 'Baixa', medium: 'Média', high: 'Alta', urgent: 'Urgente' }; return m[p] || p; }

  private showToast(type: 'success' | 'error', message: string): void {
    this.toast = { type, message };
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toast = null, 4000);
  }
}