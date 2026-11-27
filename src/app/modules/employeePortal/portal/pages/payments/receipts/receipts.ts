import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PaymentService } from '../../../../core/services/payment.service';
import { Payslip } from '../../../../core/models/payment.model';

@Component({
  selector: 'app-payments-receipts',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './receipts.html',
  styleUrls: ['./receipts.scss']
})
export class PaymentsReceipts implements OnInit {
  payslips: Payslip[] = [];
  loading = true;
  selectedPayslip: Payslip | null = null;
  selectedYear = 2026;
  years = [2026, 2025, 2024];

  constructor(private service: PaymentService) { }

  ngOnInit(): void {
    this.service.getPayslips().subscribe(p => { this.payslips = p; this.loading = false; });
  }

  get filtered(): Payslip[] { return this.payslips.filter(p => p.year === this.selectedYear); }

  setYear(y: number): void { this.selectedYear = y; }

  openPayslip(p: Payslip): void { this.selectedPayslip = p; }
  closePayslip(): void { this.selectedPayslip = null; }

  formatCurrency(v: number): string {
    return new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA', maximumFractionDigits: 0 }).format(v);
  }
  formatDate(d: Date): string {
    return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'long', year: 'numeric' });
  }
  getStatusLabel(s: string): string {
    const m: any = { draft: 'Rascunho', issued: 'Emitido', paid: 'Pago', disputed: 'Em disputa' };
    return m[s] || s;
  }
  getStatusIcon(s: string): string {
    const m: any = { draft: 'fa-file', issued: 'fa-file-invoice', paid: 'fa-check-circle', disputed: 'fa-exclamation-triangle' };
    return m[s] || 'fa-circle';
  }
  downloadPayslip(p: Payslip): void {
    alert('A gerar PDF do recibo de ' + p.month + ' ' + p.year + '...');
  }
}