import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PaymentService } from '../../../../core/services/payment.service';
import { PaymentHistory } from '../../../../core/models/payment.model';

@Component({
  selector: 'app-payments-history',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './history.html',
  styleUrls: ['./history.scss']
})
export class PaymentsHistory implements OnInit {
  history: PaymentHistory[] = [];
  filtered: PaymentHistory[] = [];
  loading = true;
  viewMode: 'list' | 'grid' = 'list';
  selectedYear = 2026;
  years = [2026, 2025];

  constructor(private service: PaymentService) { }

  ngOnInit(): void {
    this.service.getPaymentHistory().subscribe(h => { this.history = h; this.applyFilter(); this.loading = false; });
  }

  setView(m: 'list' | 'grid'): void { this.viewMode = m; }
  setYear(y: number): void { this.selectedYear = y; this.applyFilter(); }

  applyFilter(): void { this.filtered = this.history.filter(h => h.year === this.selectedYear); }

  get ytdTotal(): number { return this.filtered.reduce((s, h) => s + h.netAmount, 0); }
  get avgNet(): number { return this.filtered.length ? this.ytdTotal / this.filtered.length : 0; }
  get ytdDeductions(): number { return this.filtered.reduce((s, h) => s + h.totalDeductions, 0); }
  get ytdGross(): number { return this.filtered.reduce((s, h) => s + h.grossAmount, 0); }

  formatCurrency(v: number): string { return new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA', maximumFractionDigits: 0 }).format(v); }
  formatDate(d: Date): string { return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' }); }

  getStatusLabel(s: string): string {
    const m: any = { pending: 'Pendente', approved: 'Aprovado', paid: 'Pago', rejected: 'Rejeitado', cancelled: 'Cancelado' };
    return m[s] || s;
  }
  getStatusIcon(s: string): string {
    const m: any = { pending: 'fa-clock', approved: 'fa-thumbs-up', paid: 'fa-check-circle', rejected: 'fa-times-circle', cancelled: 'fa-ban' };
    return m[s] || 'fa-circle';
  }
}