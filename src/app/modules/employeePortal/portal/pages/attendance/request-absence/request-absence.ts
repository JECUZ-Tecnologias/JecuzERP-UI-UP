import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { AttendanceService } from '../../../../core/services/attendance.service';
import { Absence } from '../../../../core/models/attendance.model';

interface AbsenceTypeOption {
  value: string;
  label: string;
  icon: string;
  color: string;
  requiresProof: boolean;
  affectsBalance: boolean;
}

@Component({
  selector: 'app-request-absence',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './request-absence.html',
  styleUrls: ['./request-absence.scss']
})
export class RequestAbsence implements OnInit {

  form!: FormGroup;
  recentAbsences: Absence[] = [];
  balance = { total: 22, used: 10, available: 10, pending: 2 };
  loading = true;
  submitting = false;
  submitted = false;
  uploadedFileName = '';
  calculatedDays = 0;
  toast: { type: 'success' | 'error'; message: string } | null = null;
  private toastTimer: any = null;

  absenceTypes: AbsenceTypeOption[] = [
    { value: 'vacation',    label: 'Férias',                  icon: 'fa-umbrella-beach', color: '#0b3ba3', requiresProof: false, affectsBalance: true },
    { value: 'sick',        label: 'Baixa médica',            icon: 'fa-notes-medical',   color: '#dc2626', requiresProof: true,  affectsBalance: false },
    { value: 'maternity',   label: 'Licença maternidade',     icon: 'fa-baby',            color: '#db2777', requiresProof: true,  affectsBalance: false },
    { value: 'paternity',   label: 'Licença paternidade',     icon: 'fa-baby',            color: '#0891b2', requiresProof: true,  affectsBalance: false },
    { value: 'bereavement', label: 'Falecimento de familiar', icon: 'fa-heart-broken',    color: '#4b5563', requiresProof: true,  affectsBalance: false },
    { value: 'unpaid',      label: 'Sem vencimento',          icon: 'fa-user-clock',      color: '#ea580c', requiresProof: false, affectsBalance: false },
    { value: 'other',       label: 'Outro motivo',            icon: 'fa-ellipsis-h',      color: '#64748b', requiresProof: false, affectsBalance: false }
  ];

  constructor(
    private fb: FormBuilder,
    private service: AttendanceService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      type: ['', Validators.required],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      reason: ['', [Validators.required, Validators.minLength(15), Validators.maxLength(500)]],
      proofAttached: [false]
    }, { validators: this.dateRangeValidator });

    this.service.getAbsences().subscribe(data => {
      this.recentAbsences = data.slice(0, 4);
      this.loading = false;
    });

    this.service.getVacationBalance().subscribe(b => this.balance = b);

    // Recalcular dias sempre que as datas mudam
    this.form.get('startDate')?.valueChanges.subscribe(() => this.recalcDays());
    this.form.get('endDate')?.valueChanges.subscribe(() => this.recalcDays());
  }

  // Validator: endDate >= startDate e startDate >= hoje
  dateRangeValidator(control: AbstractControl): ValidationErrors | null {
    const start = control.get('startDate')?.value;
    const end = control.get('endDate')?.value;
    if (!start || !end) return null;

    const s = new Date(start);
    const e = new Date(end);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const errors: ValidationErrors = {};

    if (e < s) errors['endBeforeStart'] = true;

    // Aviso (não bloqueia) se for no passado — só bloqueia se for tipo férias
    const type = control.get('type')?.value;
    if (type === 'vacation' && s < today) {
      errors['startInPast'] = true;
    }

    return Object.keys(errors).length ? errors : null;
  }

  get f() { return this.form.controls; }
  get selectedType(): AbsenceTypeOption | null {
    const v = this.form.get('type')?.value;
    return this.absenceTypes.find(t => t.value === v) || null;
  }

  isInvalid(field: string): boolean {
    const control = this.form.get(field);
    return !!control && control.invalid && (control.touched || this.submitted);
  }

  hasFormError(errorKey: string): boolean {
    return !!this.form.errors?.[errorKey] && (this.f['endDate'].touched || this.submitted);
  }

  recalcDays(): void {
    const start = this.form.get('startDate')?.value;
    const end = this.form.get('endDate')?.value;
    if (!start || !end) { this.calculatedDays = 0; return; }
    const s = new Date(start);
    const e = new Date(end);
    if (e < s) { this.calculatedDays = 0; return; }
    // Dias úteis (excluir sábados e domingos)
    let count = 0;
    const cur = new Date(s);
    while (cur <= e) {
      const day = cur.getDay();
      if (day !== 0 && day !== 6) count++;
      cur.setDate(cur.getDate() + 1);
    }
    this.calculatedDays = count;
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.uploadedFileName = input.files[0].name;
      this.form.patchValue({ proofAttached: true });
    }
  }

  removeProof(): void {
    this.uploadedFileName = '';
    this.form.patchValue({ proofAttached: false });
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.showToast('error', 'Corrija os campos assinalados antes de submeter.');
      return;
    }

    // Validação extra: se for férias, verificar saldo
    if (this.selectedType?.value === 'vacation' && this.calculatedDays > this.balance.available) {
      this.showToast('error', 'Saldo de férias insuficiente. Disponível: ' + this.balance.available + ' dias.');
      return;
    }

    this.submitting = true;

    this.service.submitAbsenceRequest(this.form.value).subscribe({
      next: (res) => {
        this.submitting = false;
        if (res.success) {
          this.showToast('success', 'Pedido submetido com sucesso! Aguarda aprovação do RH.');
          setTimeout(() => this.router.navigate(['/portal/attendance/my-absences']), 1500);
        } else {
          this.showToast('error', res.message || 'Erro ao submeter o pedido.');
        }
      },
      error: () => {
        this.submitting = false;
        this.showToast('error', 'Erro de comunicação. Tente novamente.');
      }
    });
  }

  onCancel(): void {
    this.router.navigate(['/portal/attendance/my-absences']);
  }

  private showToast(type: 'success' | 'error', message: string): void {
    this.toast = { type, message };
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toast = null, 4000);
  }

  dismissToast(): void {
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toast = null;
  }

  // Formatação
  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  getTypeLabel(type: string): string {
    return this.absenceTypes.find(t => t.value === type)?.label || type;
  }

  getTypeIcon(type: string): string {
    return this.absenceTypes.find(t => t.value === type)?.icon || 'fa-calendar';
  }

  getStatusLabel(s: string): string {
    const map: any = { pending: 'Pendente', approved: 'Aprovada', rejected: 'Rejeitada', cancelled: 'Cancelada' };
    return map[s] || s;
  }

  getStatusIcon(s: string): string {
    const map: any = { pending: 'fa-clock', approved: 'fa-check-circle', rejected: 'fa-times-circle', cancelled: 'fa-ban' };
    return map[s] || 'fa-circle';
  }

  getCharCount(): number {
    return this.form.get('reason')?.value?.length || 0;
  }

  getBalancePercent(): number {
    if (!this.balance.total) return 0;
    return (this.balance.available / this.balance.total) * 100;
  }
}