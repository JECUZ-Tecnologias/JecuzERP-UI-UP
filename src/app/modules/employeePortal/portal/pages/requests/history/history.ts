import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { RequestService } from '../../../../core/services/request.service';
import { SupportRequest } from '../../../../core/models/request.model';

@Component({
  selector: 'app-requests-history',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './history.html',
  styleUrls: ['./history.scss']
})
export class RequestsHistory implements OnInit {
  requests: SupportRequest[] = [];
  filtered: SupportRequest[] = [];
  loading = true;
  viewMode: 'list' | 'grid' = 'list';
  activeFilter: 'all' | 'completed' | 'rejected' | 'cancelled' = 'all';
  selectedRequest: SupportRequest | null = null;

  constructor(private service: RequestService) { }

  ngOnInit(): void {
    this.service.getHistoryRequests().subscribe(r => {
      this.requests = [...r].sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
      this.applyFilter();
      this.loading = false;
    });
  }

  setView(v: 'list' | 'grid'): void { this.viewMode = v; }
  setFilter(f: typeof this.activeFilter): void { this.activeFilter = f; this.applyFilter(); }
  applyFilter(): void { this.filtered = this.activeFilter === 'all' ? this.requests : this.requests.filter(r => r.status === this.activeFilter); }
  countByStatus(s: string): number { return this.requests.filter(r => r.status === s).length; }

  get avgResolutionDays(): number {
    const completed = this.requests.filter(r => r.status === 'completed' && r.completedAt);
    if (!completed.length) return 0;
    const total = completed.reduce((sum, r) => sum + Math.ceil((new Date(r.completedAt!).getTime() - new Date(r.createdAt).getTime()) / 86400000), 0);
    return Math.round(total / completed.length);
  }
  get approvalRate(): number {
    const decided = this.requests.filter(r => r.status === 'completed' || r.status === 'rejected');
    if (!decided.length) return 0;
    return Math.round((this.requests.filter(r => r.status === 'completed').length / decided.length) * 100);
  }

  openDetail(r: SupportRequest): void { this.selectedRequest = r; }
  closeDetail(): void { this.selectedRequest = null; }

  getResolutionDays(r: SupportRequest): number {
    if (!r.completedAt) return 0;
    return Math.ceil((new Date(r.completedAt).getTime() - new Date(r.createdAt).getTime()) / 86400000);
  }

  formatDate(d: Date | string | undefined): string {
    if (!d) return '—';
    return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' });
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
    const m: any = { completed: 'Concluído', rejected: 'Rejeitado', cancelled: 'Cancelado' };
    return m[s] || s;
  }
  getStatusIcon(s: string): string {
    const m: any = { completed: 'fa-check-double', rejected: 'fa-times-circle', cancelled: 'fa-ban' };
    return m[s] || 'fa-circle';
  }
  getPriorityLabel(p: string): string { const m: any = { low: 'Baixa', medium: 'Média', high: 'Alta', urgent: 'Urgente' }; return m[p] || p; }
}