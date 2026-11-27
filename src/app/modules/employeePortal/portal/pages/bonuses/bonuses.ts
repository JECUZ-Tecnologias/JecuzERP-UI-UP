import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PaymentService } from '../../../core/services/payment.service';
import { Bonus } from '../../../core/models/payment.model';

@Component({
  selector: 'app-bonuses',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './bonuses.html',
  styleUrls: ['./bonuses.scss']
})
export class Bonuses implements OnInit {
  bonuses: Bonus[] = [];
  filtered: Bonus[] = [];
  loading = true;
  activeFilter: 'all' | 'performance' | 'annual' | 'project' | 'referral' | 'spot' = 'all';

  constructor(private service: PaymentService) { }

  ngOnInit(): void {
    this.service.getBonuses().subscribe(b => { this.bonuses = b; this.applyFilter(); this.loading = false; });
  }

  setFilter(f: typeof this.activeFilter): void { this.activeFilter = f; this.applyFilter(); }
  applyFilter(): void { this.filtered = this.activeFilter === 'all' ? this.bonuses : this.bonuses.filter(b => b.type === this.activeFilter); }
  countByType(t: string): number { return this.bonuses.filter(b => b.type === t).length; }

  get totalPaid(): number { return this.bonuses.filter(b => b.status === 'paid').reduce((s, b) => s + b.netAmount, 0); }
  get totalPending(): number { return this.bonuses.filter(b => b.status === 'pending' || b.status === 'approved').reduce((s, b) => s + b.netAmount, 0); }
  get ytdTotal(): number { return this.bonuses.filter(b => new Date(b.paymentDate).getFullYear() === 2026 && b.status === 'paid').reduce((s, b) => s + b.netAmount, 0); }

  formatCurrency(v: number): string { return new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA', maximumFractionDigits: 0 }).format(v); }
  formatDate(d: Date): string { return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' }); }

  getTypeLabel(t: string): string {
    const m: any = { performance: 'Desempenho', annual: 'Anual', project: 'Projeto', referral: 'Referral', spot: 'Spot' };
    return m[t] || t;
  }
  getTypeIcon(t: string): string {
    const m: any = { performance: 'fa-trophy', annual: 'fa-gift', project: 'fa-rocket', referral: 'fa-user-plus', spot: 'fa-star' };
    return m[t] || 'fa-circle';
  }
  getStatusLabel(s: string): string {
    const m: any = { pending: 'Pendente', approved: 'Aprovada', paid: 'Paga', rejected: 'Rejeitada', cancelled: 'Cancelada' };
    return m[s] || s;
  }
  getStatusIcon(s: string): string {
    const m: any = { pending: 'fa-clock', approved: 'fa-thumbs-up', paid: 'fa-check-circle', rejected: 'fa-times-circle', cancelled: 'fa-ban' };
    return m[s] || 'fa-circle';
  }
}