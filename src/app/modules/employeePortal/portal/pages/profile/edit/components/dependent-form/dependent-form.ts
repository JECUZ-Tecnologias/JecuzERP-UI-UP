import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { EditDependentForm, EditDependentFormResult, RelationshipType } from '../../../../../../core/models/edit-dependent-form.model';

@Component({
  selector: 'app-dependent-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './dependent-form.html',
  styleUrls: ['./dependent-form.scss']
})
export class DependentForm implements OnInit {

  @Input() initialData?: Partial<EditDependentForm>;
  @Input() mode: 'create' | 'edit' = 'create';
  @Output() saved = new EventEmitter<EditDependentFormResult>();
  @Output() cancelled = new EventEmitter<void>();

  form!: FormGroup;
  submitted = false;

  relationships: { value: RelationshipType; label: string }[] = [
    { value: 'filho', label: 'Filho' },
    { value: 'filha', label: 'Filha' },
    { value: 'conjuge', label: 'Cônjuge' },
    { value: 'pai', label: 'Pai' },
    { value: 'mae', label: 'Mãe' },
    { value: 'outro', label: 'Outro' }
  ];

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      fullName: [this.initialData?.fullName || '', [Validators.required, Validators.minLength(3)]],
      relationship: [this.initialData?.relationship || 'filho', Validators.required],
      birthDate: [this.initialData?.birthDate || '', [Validators.required, this.pastDateValidator]],
      gender: [this.initialData?.gender || 'male', Validators.required],
      nif: [this.initialData?.nif || '', [Validators.required, Validators.pattern(/^\d{9,10}$/)]],
      fiscalDependent: [this.initialData?.fiscalDependent ?? true],
      healthInsurance: [this.initialData?.healthInsurance ?? false]
    });
  }

  pastDateValidator(control: any) {
    if (!control.value) return null;
    const date = new Date(control.value);
    if (date > new Date()) return { futureDate: true };
    return null;
  }

  get f() { return this.form.controls; }
  get isEdit(): boolean { return this.mode === 'edit'; }

  isInvalid(field: string): boolean {
    const control = this.form.get(field);
    return !!control && control.invalid && (control.touched || this.submitted);
  }

  onSubmit(): void {
    this.submitted = true;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.saved.emit({ success: false, message: 'Corrija os campos assinalados.' });
      return;
    }
    const msg = this.isEdit
      ? 'Dependente atualizado com sucesso.'
      : 'Dependente adicionado com sucesso.';
    this.saved.emit({ success: true, data: this.form.value, message: msg });
    if (!this.isEdit) this.form.reset({ gender: 'male', relationship: 'filho', fiscalDependent: true, healthInsurance: false });
  }

  onCancel(): void {
    this.cancelled.emit();
  }
}