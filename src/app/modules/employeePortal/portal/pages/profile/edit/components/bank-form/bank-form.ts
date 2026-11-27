import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { EditBankForm, EditBankFormResult } from '../../../../../../core/models/edit-bank-form.model';

@Component({
  selector: 'app-bank-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './bank-form.html',
  styleUrls: ['./bank-form.scss']
})
export class BankForm implements OnInit {

  @Input() initialData?: Partial<EditBankForm>;
  @Output() saved = new EventEmitter<EditBankFormResult>();
  @Output() cancelled = new EventEmitter<void>();

  form!: FormGroup;
  submitted = false;

  banks = [
    'Banco Angolano de Investimentos (BAI)',
    'Banco BFA',
    'Banco BIC',
    'Banco Millennium Atlântico',
    'Standard Bank Angola',
    'Banco Sol',
    'Banco de Fomento Angola (BFA)',
    'Outro'
  ];

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      bankName: [this.initialData?.bankName || '', Validators.required],
      iban: [this.initialData?.iban || '', [Validators.required, this.ibanValidator]],
      accountNumber: [this.initialData?.accountNumber || '', Validators.required],
      holderName: [this.initialData?.holderName || '', [Validators.required, Validators.minLength(3)]],
      branch: [this.initialData?.branch || ''],
      swift: [this.initialData?.swift || '', [Validators.pattern(/^[A-Z]{4}[A-Z]{2}[A-Z0-9]{2}([A-Z0-9]{3})?$/)]]
    });
  }

  // Validator de IBAN angolano (AO + 23 dígitos)
  ibanValidator(control: AbstractControl): ValidationErrors | null {
    if (!control.value) return null;
    const cleaned = control.value.replace(/\s/g, '').toUpperCase();
    if (!/^AO\d{23}$/.test(cleaned)) {
      return { invalidIban: true };
    }
    return null;
  }

  get f() { return this.form.controls; }

  isInvalid(field: string): boolean {
    const control = this.form.get(field);
    return !!control && control.invalid && (control.touched || this.submitted);
  }

  formatIban(): void {
    const control = this.form.get('iban');
    if (!control?.value) return;
    const cleaned = control.value.replace(/\s/g, '').toUpperCase();
    const formatted = cleaned.replace(/(.{4})/g, '$1 ').trim();
    control.setValue(formatted, { emitEvent: false });
  }

  onSubmit(): void {
    this.submitted = true;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.saved.emit({ success: false, message: 'Corrija os campos assinalados.' });
      return;
    }
    const data = { ...this.form.value };
    data.iban = data.iban.replace(/\s/g, '').toUpperCase();
    this.saved.emit({ success: true, data, message: 'Dados bancários guardados com sucesso.' });
  }

  onCancel(): void {
    this.cancelled.emit();
  }

  resetForm(): void {
    this.form.reset(this.initialData || {});
    this.submitted = false;
  }
}