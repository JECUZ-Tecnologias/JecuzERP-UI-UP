import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PaymentService } from '../../../core/services/payment.service';
import { Advance } from '../../../core/models/payment.model';

@Component({
  selector: 'app-salary-advances',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './salary-advances.html',
  styleUrls: ['./salary-advances.scss']
})
export class SalaryAdvances implements OnInit {
  advances: Advance[] = [];
  filtered: Advance[] = [];
  loading = true;
  activeFilter: 'all' | 'pending' | 'approved' | 'paid' = 'all';

  constructor(private service: PaymentService) { }

  ngOnInit(): void {
    this.service.getAdvances().subscribe(a => { this.advances = a; this.applyFilter(); this.loading = false; });
  }

  setFilter(f: typeof this.activeFilter): void { this.activeFilter = f; this.applyFilter(); }
  applyFilter(): void { this.filtered = this.activeFilter === 'all' ? this.advances : this.advances.filter(a => a.status === this.activeFilter); }
  countByStatus(s: string): number { return this.advances.filter(a => a.status === s).length; }

  get totalOutstanding(): number { return this.advances.filter(a => a.status === 'approved').reduce((sum, a) => sum + a.remainingAmount, 0); }
  get monthlyDeduction(): number { return this.advances.filter(a => a.status === 'approved').reduce((sum, a) => sum + a.monthlyDeduction, 0); }

  formatCurrency(v: number): string { return new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA', maximumFractionDigits: 0 }).format(v); }
  formatDate(d: Date): string { return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' }); }
  getStatusLabel(s: string): string { const m: any = { pending: 'Pendente', approved: 'Ativo', paid: 'Pago', rejected: 'Rejeitado' }; return m[s] || s; }
  getStatusIcon(s: string): string { const m: any = { pending: 'fa-clock', approved: 'fa-hand-holding-usd', paid: 'fa-check-circle', rejected: 'fa-times-circle' }; return m[s] || 'fa-circle'; }
  getProgressPercent(a: Advance): number { return a.installments ? (a.paidInstallments / a.installments) * 100 : 0; }
}