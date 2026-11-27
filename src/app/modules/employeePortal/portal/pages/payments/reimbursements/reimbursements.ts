import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PaymentService } from '../../../../core/services/payment.service';
import { Reimbursement } from '../../../../core/models/payment.model';

@Component({
  selector: 'app-payments-reimbursements',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './reimbursements.html',
  styleUrls: ['./reimbursements.scss']
})
export class PaymentsReimbursements implements OnInit {
  reimbursements: Reimbursement[] = [];
  filtered: Reimbursement[] = [];
  loading = true;
  activeFilter: 'all' | 'pending' | 'approved' | 'paid' = 'all';

  constructor(private service: PaymentService) { }

  ngOnInit(): void {
    this.service.getReimbursements().subscribe(r => { this.reimbursements = r; this.applyFilter(); this.loading = false; });
  }

  setFilter(f: typeof this.activeFilter): void { this.activeFilter = f; this.applyFilter(); }
  applyFilter(): void { this.filtered = this.activeFilter === 'all' ? this.reimbursements : this.reimbursements.filter(r => r.status === this.activeFilter); }
  countByStatus(s: string): number { return this.reimbursements.filter(r => r.status === s).length; }

  get totalPaid(): number { return this.reimbursements.filter(r => r.status === 'paid').reduce((s, r) => s + r.amount, 0); }
  get totalPending(): number { return this.reimbursements.filter(r => r.status === 'pending').reduce((s, r) => s + r.amount, 0); }

  formatCurrency(v: number): string { return new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA', maximumFractionDigits: 0 }).format(v); }
  formatDate(d: Date): string { return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' }); }

  getTypeLabel(t: string): string {
    const m: any = { travel: 'Viagem', meal: 'Refeição', training: 'Formação', medical: 'Médico', equipment: 'Equipamento', other: 'Outro' };
    return m[t] || t;
  }
  getTypeIcon(t: string): string {
    const m: any = { travel: 'fa-plane', meal: 'fa-utensils', training: 'fa-graduation-cap', medical: 'fa-heartbeat', equipment: 'fa-laptop', other: 'fa-receipt' };
    return m[t] || 'fa-receipt';
  }
  getStatusLabel(s: string): string {
    const m: any = { pending: 'Pendente', approved: 'Aprovado', paid: 'Reembolsado', rejected: 'Rejeitado', cancelled: 'Cancelado' };
    return m[s] || s;
  }
  getStatusIcon(s: string): string {
    const m: any = { pending: 'fa-clock', approved: 'fa-thumbs-up', paid: 'fa-check-circle', rejected: 'fa-times-circle', cancelled: 'fa-ban' };
    return m[s] || 'fa-circle';
  }
}