import { Component, OnInit } from '@angular/core';

import {
  ReactiveFormsModule,
  Validators,
  NonNullableFormBuilder,
  FormGroup,
} from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { PayrollParamTypeService } from '@core/services/payroll-param-type.service';

@Component({
  selector: 'app-create-payroll-param-type',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './create-payroll-param-type.html',
})
export class CreatePayrollParamType implements OnInit {
  form!: FormGroup;
  isSubmitting = false;
  errorMessage: string | null = null;
  isEditMode = false;
  typeId: string | number | null = null;

  constructor(
    private fb: NonNullableFormBuilder,
    private typeService: PayrollParamTypeService,
    private router: Router,
    private route: ActivatedRoute,
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.checkEditMode();
  }

  private initForm(): void {
    this.form = this.fb.group({
      id: [null],
      code: [null, [Validators.required, Validators.min(1)]],
      description: ['', [Validators.required, Validators.minLength(3)]],
      companyId: [1, [Validators.required]],
      createdAt: [new Date().toISOString()],
      updatedAt: [new Date().toISOString()],
    });
  }

  private checkEditMode(): void {
    this.typeId = this.route.snapshot.paramMap.get('id');

    if (this.typeId) {
      this.isEditMode = true;
      this.isSubmitting = true;

      this.typeService.getById(this.typeId).subscribe({
        next: (data) => {
          if (data) {
            this.form.patchValue(data);
          }
          this.isSubmitting = false;
        },
        error: (err) => {
          console.error('Erro ao obter tipo de parâmetro:', err);
          this.errorMessage =
            'Não foi possível ler as informações deste tipo de parâmetro.';
          this.isSubmitting = false;
        },
      });
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = null;

    if (this.isEditMode && this.typeId) {
      this.typeService.update(this.typeId, this.form.value).subscribe({
        next: () => this.handleSuccess(),
        error: (err) => this.handleError(err),
      });
    } else {
      this.typeService.create(this.form.value).subscribe({
        next: () => this.handleSuccess(),
        error: (err) => this.handleError(err),
      });
    }
  }

  private handleSuccess(): void {
    this.isSubmitting = false;
    this.router.navigate(['/hcm/configuracoes/tipos-parametros-folha']);
  }

  private handleError(err: any): void {
    console.error('Erro ao guardar tipo de parâmetro:', err);
    this.errorMessage = err.error?.message || 'Erro inesperado do servidor.';
    this.isSubmitting = false;
  }

  isInvalid(controlName: string): boolean {
    const control = this.form.get(controlName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }
}
