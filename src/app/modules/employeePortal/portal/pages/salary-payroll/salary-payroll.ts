import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PaymentService } from '../../../core/services/payment.service';
import { SalaryStructure, Deduction, MonthlySalary, PaymentSummary } from '../../../core/models/payment.model';

@Component({
  selector: 'app-salary-payroll',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './salary-payroll.html',
  styleUrls: ['./salary-payroll.scss']
})
export class SalaryPayroll implements OnInit {
  structure!: SalaryStructure;
  deductions: Deduction[] = [];
  current!: MonthlySalary;
  summary!: PaymentSummary;
  loading = true;

  constructor(private service: PaymentService) { }

  ngOnInit(): void {
    this.service.getSalaryStructure().subscribe(s => this.structure = s);
    this.service.getDeductions().subscribe(d => this.deductions = d);
    this.service.getCurrentMonthSalary().subscribe(c => this.current = c);
    this.service.getSummary().subscribe(s => { this.summary = s; this.loading = false; });
  }

  formatCurrency(v: number): string {
    return new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA', maximumFractionDigits: 0 }).format(v);
  }
  formatDate(d: Date): string {
    return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'long', year: 'numeric' });
  }
  getDeductionTypeIcon(t: string): string {
    const m: any = { tax: 'fa-landmark', social: 'fa-shield-alt', insurance: 'fa-heartbeat', advance: 'fa-hand-holding-usd', other: 'fa-circle' };
    return m[t] || 'fa-circle';
  }
  getDeductionTypeLabel(t: string): string {
    const m: any = { tax: 'Imposto', social: 'Segurança Social', insurance: 'Seguro', advance: 'Adiantamento', other: 'Outro' };
    return m[t] || t;
  }
}