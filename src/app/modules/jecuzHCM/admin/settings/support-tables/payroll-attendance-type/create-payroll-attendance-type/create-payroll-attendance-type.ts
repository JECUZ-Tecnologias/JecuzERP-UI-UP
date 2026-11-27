import { Component, OnInit } from '@angular/core';

import {
  ReactiveFormsModule,
  Validators,
  NonNullableFormBuilder,
  FormGroup,
} from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { PayrollAttendanceTypeService } from '@core/services/payroll-attendance-type.service';

@Component({
  selector: 'app-create-payroll-attendance-type',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './create-payroll-attendance-type.html',
})
export class CreatePayrollAttendanceType implements OnInit {
  form!: FormGroup;
  isSubmitting = false;
  errorMessage: string | null = null;
  isEditMode = false;
  entityId: string | number | null = null;

  constructor(
    private fb: NonNullableFormBuilder,
    private service: PayrollAttendanceTypeService,
    private router: Router,
    private route: ActivatedRoute,
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.entityId = this.route.snapshot.paramMap.get('id');
    if (this.entityId) {
      this.isEditMode = true;
      this.loadData();
    }
  }

  private initForm(): void {
    this.form = this.fb.group({
      id: [null],
      code: ['', [Validators.required]],
      description: ['', [Validators.required, Validators.minLength(3)]],
      companyId: [1],
      createdAt: [new Date().toISOString()],
      updatedAt: [new Date().toISOString()],
    });
  }

  private loadData(): void {
    if (!this.entityId) return;
    this.isSubmitting = true;
    this.service.getById(this.entityId).subscribe({
      next: (data) => {
        this.form.patchValue(data);
        this.isSubmitting = false;
      },
      error: (err) => {
        this.errorMessage = 'Impossível carregar os dados.';
        this.isSubmitting = false;
      },
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    const request = this.isEditMode
      ? this.service.update(this.entityId!, this.form.value)
      : this.service.create(this.form.value);

    request.subscribe({
      next: () =>
        this.router.navigate(['/hcm/configuracoes/tipos-assiduidade']),
      error: (err) => {
        this.errorMessage = err.error?.message || 'Erro ao guardar dados.';
        this.isSubmitting = false;
      },
    });
  }

  isInvalid(controlName: string): boolean {
    const control = this.form.get(controlName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }
}
