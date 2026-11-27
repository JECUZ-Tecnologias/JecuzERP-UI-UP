import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { VacationService } from '../../../core/services/vacation.service';
import { VacationBalance, VacationPeriod } from '../../../core/models/vacation.model';

@Component({
  selector: 'app-vacation-request',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './vacation-request.html',
  styleUrls: ['./vacation-request.scss']
})
export class VacationRequest implements OnInit {
  form!: FormGroup;
  balance!: VacationBalance;
  periods: VacationPeriod[] = [];
  loading = true;
  submitting = false;
  submitted = false;
  calculatedDays = 0;
  uploadedFileName = '';
  toast: { type: 'success' | 'error'; message: string } | null = null;
  private toastTimer: any = null;

  constructor(private fb: FormBuilder, private service: VacationService, private router: Router) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      reason: ['', [Validators.required, Validators.minLength(15), Validators.maxLength(500)]],
      proofAttached: [false]
    }, { validators: this.dateValidator });

    this.service.getBalance().subscribe(b => { this.balance = b; this.loading = false; });
    this.service.getVacationPeriods().subscribe(p => this.periods = p);

    this.form.get('startDate')?.valueChanges.subscribe(() => this.recalcDays());
    this.form.get('endDate')?.valueChanges.subscribe(() => this.recalcDays());
  }

  dateValidator(c: AbstractControl): ValidationErrors | null {
    const s = c.get('startDate')?.value;
    const e = c.get('endDate')?.value;
    if (!s || !e) return null;
    const errs: any = {};
    if (new Date(e) < new Date(s)) errs['endBeforeStart'] = true;
    return Object.keys(errs).length ? errs : null;
  }

  get f() { return this.form.controls; }
  isInvalid(field: string): boolean { const c = this.form.get(field); return !!c && c.invalid && (c.touched || this.submitted); }
  hasFormError(e: string): boolean { return !!this.form.errors?.[e] && (this.f['endDate'].touched || this.submitted); }

  recalcDays(): void {
    const s = this.form.get('startDate')?.value;
    const e = this.form.get('endDate')?.value;
    if (!s || !e) { this.calculatedDays = 0; return; }
    const sd = new Date(s); const ed = new Date(e);
    if (ed < sd) { this.calculatedDays = 0; return; }
    let count = 0; const cur = new Date(sd);
    while (cur <= ed) { const d = cur.getDay(); if (d !== 0 && d !== 6) count++; cur.setDate(cur.getDate() + 1); }
    this.calculatedDays = count;
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files?.length) { this.uploadedFileName = input.files[0].name; this.form.patchValue({ proofAttached: true }); }
  }
  removeProof(): void { this.uploadedFileName = ''; this.form.patchValue({ proofAttached: false }); }

  onSubmit(): void {
    this.submitted = true;
    if (this.form.invalid) { this.form.markAllAsTouched(); this.showToast('error', 'Corrija os campos assinalados.'); return; }
    if (this.calculatedDays > this.balance.available) { this.showToast('error', 'Saldo insuficiente. Disponível: ' + this.balance.available + ' dias.'); return; }
    this.submitting = true;
    this.service.submitVacationRequest(this.form.value).subscribe(res => {
      this.submitting = false;
      if (res.success) { this.showToast('success', 'Pedido submetido com sucesso!'); setTimeout(() => this.router.navigate(['/portal/vacation/mine']), 1500); }
      else this.showToast('error', res.message);
    });
  }

  onCancel(): void { this.router.navigate(['/portal/vacation/mine']); }

  showToast(type: 'success' | 'error', m: string): void {
    this.toast = { type, message: m };
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toast = null, 4000);
  }
  dismissToast(): void { if (this.toastTimer) clearTimeout(this.toastTimer); this.toast = null; }

  formatDate(d: Date): string { return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' }); }
  getCharCount(): number { return this.form.get('reason')?.value?.length || 0; }
  getBalancePercent(): number { return this.balance ? (this.balance.available / this.balance.total) * 100 : 0; }
  getPeriodStatusLabel(s: string): string { return s === 'open' ? 'Aberto' : s === 'closed' ? 'Fechado' : 'Restrito'; }
}