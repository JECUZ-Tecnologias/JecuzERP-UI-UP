import { Component, OnInit } from '@angular/core';

import {
  ReactiveFormsModule,
  Validators,
  NonNullableFormBuilder,
  FormGroup,
} from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { PayrollParamItemService } from '@core/services/payroll-param-item.service';
import { PayrollParamService } from '@core/services/payroll-param.service';
import { TaxChargeService } from '@core/services/tax-charge.service';
import { PayrollParamModel } from '@core/models/payroll-param.model';
import { TaxChargeModel } from '@core/models/tax-charge.model';
import { ApiUtilsService } from '@core/shared/utils/api-utils.service';

@Component({
  selector: 'app-create-payroll-param-item',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './create-payroll-param-item.html',
  styleUrls: ['./create-payroll-param-item.scss'],
})
export class CreatePayrollParamItem implements OnInit {
  form!: FormGroup;
  isSubmitting = false;
  isLoadingParams = false;
  isLoadingTaxes = false;
  errorMessage: string | null = null;
  isEditMode = false;
  itemId: string | number | null = null;

  payrollParamList: PayrollParamModel[] = [];
  taxChargeList: TaxChargeModel[] = [];

  constructor(
    private fb: NonNullableFormBuilder,
    private payrollParamItemService: PayrollParamItemService,
    private payrollParamService: PayrollParamService,
    private taxChargeService: TaxChargeService,
    private router: Router,
    private route: ActivatedRoute,
    private apiUtils: ApiUtilsService,
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.loadPayrollParams();
    this.loadTaxCharges();
    this.checkEditMode();
  }

  private initForm(): void {
    this.form = this.fb.group({
      id: [null],
      payrollParamId: [null, [Validators.required]],
      taxChargeId: [null, [Validators.required]],
      value: [0, [Validators.required, Validators.min(0)]],
      isFixedValues: [true, [Validators.required]],
      companyId: ['1', [Validators.required]],
      createdAt: [new Date().toISOString()],
      updatedAt: [new Date().toISOString()],
    });
  }

  private loadPayrollParams(): void {
    this.isLoadingParams = true;
    this.payrollParamService.getAll().subscribe({
      next: (response: any) => {
        this.payrollParamList = this.apiUtils.extractData<any>(response);
        this.isLoadingParams = false;
      },
      error: (err) => {
        console.error('Erro ao carregar parâmetros de salário:', err);
        this.errorMessage = 'Não foi possível listar os parâmetros de salário.';
        this.payrollParamList = [];
        this.isLoadingParams = false;
      },
    });
  }

  private loadTaxCharges(): void {
    this.isLoadingTaxes = true;
    this.taxChargeService.getAll().subscribe({
      next: (response: any) => {
        this.taxChargeList = this.apiUtils.extractData<any>(response);
        this.isLoadingTaxes = false;
      },
      error: (err) => {
        console.error('Erro ao carregar taxas e encargos:', err);
        this.errorMessage = 'Não foi possível listar as taxas e encargos.';
        this.taxChargeList = [];
        this.isLoadingTaxes = false;
      },
    });
  }
  private checkEditMode(): void {
    this.itemId = this.route.snapshot.paramMap.get('id');

    if (this.itemId) {
      this.isEditMode = true;
      this.isSubmitting = true;

      this.payrollParamItemService.getById(this.itemId).subscribe({
        next: (data) => {
          if (data) {
            this.form.patchValue(data);
          }
          this.isSubmitting = false;
        },
        error: (err) => {
          console.error('Erro ao obter item de parâmetro:', err);
          this.errorMessage =
            'Não foi possível carregar os dados do registo para edição.';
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

    if (this.isEditMode && this.itemId) {
      this.payrollParamItemService
        .update(this.itemId, this.form.value)
        .subscribe({
          next: () => this.handleSuccess(),
          error: (err) => this.handleError(err),
        });
    } else {
      this.payrollParamItemService.create(this.form.value).subscribe({
        next: () => this.handleSuccess(),
        error: (err) => this.handleError(err),
      });
    }
  }

  private handleSuccess(): void {
    this.isSubmitting = false;
    this.router.navigate(['/hcm/configuracoes/itens-parametros-folha']);
  }

  private handleError(err: any): void {
    console.error('Erro ao salvar item de parâmetro:', err);
    this.errorMessage =
      err.error?.message ||
      'Ocorreu um erro ao processar a operação. Tente novamente.';
    this.isSubmitting = false;
  }

  isInvalid(controlName: string): boolean {
    const control = this.form.get(controlName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }
}
