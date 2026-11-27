import { Component, OnInit } from '@angular/core';

import {
  ReactiveFormsModule,
  Validators,
  NonNullableFormBuilder,
  FormGroup,
} from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { PayrollParamService } from '@core/services/payroll-param.service';
import { PayrollParamTypeService } from '@core/services/payroll-param-type.service';
import { ApiUtilsService } from '@core/shared/utils/api-utils.service';

@Component({
  selector: 'app-create-payroll-param',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './create-payroll-param.html',
})
export class CreatePayrollParam implements OnInit {
  form!: FormGroup;
  isSubmitting = false;
  isLoadingTypes = false;
  errorMessage: string | null = null;
  isEditMode = false;
  paramId: string | number | null = null;

  // Lista alimentada via API externa
  paramTypes: any[] = [];

  constructor(
    private fb: NonNullableFormBuilder,
    private payrollParamService: PayrollParamService,
    private paramTypeService: PayrollParamTypeService,
    private router: Router,
    private route: ActivatedRoute,
    private apiUtils: ApiUtilsService,
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.loadParamTypes();
    this.checkEditMode();
  }

  private initForm(): void {
    this.form = this.fb.group({
      id: [null],
      code: ['', [Validators.required]],
      name: ['', [Validators.required, Validators.minLength(2)]],
      description: [''],
      payrollParamTypeId: [null, [Validators.required]], // Mudado para null para validação estrita
      companyId: [1, [Validators.required]],
      createdAt: [new Date().toISOString()],
      updatedAt: [new Date().toISOString()],
    });
  }

  private loadParamTypes(): void {
    this.isLoadingTypes = true;
    this.paramTypeService.getAll().subscribe({
      next: (response: any) => {
        this.paramTypes = this.apiUtils.extractData<any>(response);
        this.isLoadingTypes = false;
      },
      error: (err) => {
        console.error('Erro ao buscar classificações de verbas:', err);
        this.errorMessage =
          'Não foi possível carregar as classificações taxonómicas.';
        this.paramTypes = [];
        this.isLoadingTypes = false;
      },
    });
  }

  private checkEditMode(): void {
    this.paramId = this.route.snapshot.paramMap.get('id');

    if (this.paramId) {
      this.isEditMode = true;
      this.isSubmitting = true;

      this.payrollParamService.getById(this.paramId).subscribe({
        next: (data) => {
          if (data) {
            this.form.patchValue(data);
          }
          this.isSubmitting = false;
        },
        error: (err) => {
          console.error('Erro ao obter parâmetro salarial:', err);
          this.errorMessage = 'Impossível carregar os dados desta rúbrica.';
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

    if (this.isEditMode && this.paramId) {
      this.payrollParamService.update(this.paramId, this.form.value).subscribe({
        next: () => this.handleSuccess(),
        error: (err) => this.handleError(err),
      });
    } else {
      this.payrollParamService.create(this.form.value).subscribe({
        next: () => this.handleSuccess(),
        error: (err) => this.handleError(err),
      });
    }
  }

  private handleSuccess(): void {
    this.isSubmitting = false;
    this.router.navigate(['/hcm/configuracoes/parametros-folha']);
  }

  private handleError(err: any): void {
    console.error('Erro ao guardar rúbrica:', err);
    this.errorMessage =
      err.error?.message || 'Erro de persistência no servidor.';
    this.isSubmitting = false;
  }

  isInvalid(controlName: string): boolean {
    const control = this.form.get(controlName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }
}
