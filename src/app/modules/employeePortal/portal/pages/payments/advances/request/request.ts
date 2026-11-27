import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PaymentService } from '../../../../../core/services/payment.service';
import { PaymentSummary } from '../../../../../core/models/payment.model';

@Component({
  selector: 'app-payments-advances-request',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './request.html',
  styleUrls: ['./request.scss']
})
export class PaymentsAdvancesRequest implements OnInit {
  form!: FormGroup;
  summary!: PaymentSummary;
  loading = true;
  submitting = false;
  submitted = false;
  toast: { type: 'success' | 'error'; message: string } | null = null;
  private toastTimer: any = null;

  minAmount = 50000;
  maxAmount = 500000;
  installmentOptions = [1, 2, 3, 4, 5, 6];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private service: PaymentService
  ) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      amount: [null, [Validators.required, Validators.min(this.minAmount), Validators.max(this.maxAmount)]],
      installments: [3, Validators.required],
      reason: ['', [Validators.required, Validators.minLength(20), Validators.maxLength(300)]],
      confirm: [false, Validators.requiredTrue]
    });

    this.service.getSummary().subscribe(s => { this.summary = s; this.loading = false; });
  }

  get f() { return this.form.controls; }
  get selectedAmount(): number { return Number(this.form.get('amount')?.value) || 0; }
  get selectedInstallments(): number { return Number(this.form.get('installments')?.value) || 1; }
  get monthlyDeduction(): number { return this.selectedAmount ? this.selectedAmount / this.selectedInstallments : 0; }
  get netAfterDeduction(): number { return this.summary ? this.summary.currentNet - this.monthlyDeduction : 0; }

  isInvalid(field: string): boolean {
    const c = this.form.get(field);
    return !!c && c.invalid && (c.touched || this.submitted);
  }
  getCharCount(): number { return this.form.get('reason')?.value?.length || 0; }

  formatCurrency(v: number): string {
    return new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA', maximumFractionDigits: 0 }).format(v);
  }

  onSubmit(): void {
    this.submitted = true;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.showToast('error', 'Corrija os campos assinalados.');
      return;
    }
    this.submitting = true;
    this.service.submitAdvanceRequest({
      amount: this.selectedAmount,
      installments: this.selectedInstallments,
      reason: this.form.value.reason
    }).subscribe(res => {
      this.submitting = false;
      if (res.success) {
        this.showToast('success', 'Pedido submetido com sucesso!');
        setTimeout(() => this.router.navigate(['/portal/payments/advances']), 1400);
      } else {
        this.showToast('error', res.message);
      }
    });
  }

  onCancel(): void { this.router.navigate(['/portal/payments/advances']); }

  private showToast(type: 'success' | 'error', message: string): void {
    this.toast = { type, message };
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toast = null, 4000);
  }
  dismissToast(): void { if (this.toastTimer) clearTimeout(this.toastTimer); this.toast = null; }
}