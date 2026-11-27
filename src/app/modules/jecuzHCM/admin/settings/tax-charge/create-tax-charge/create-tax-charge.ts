import { Component, OnInit } from '@angular/core';

import {
  ReactiveFormsModule,
  Validators,
  NonNullableFormBuilder,
  FormGroup,
} from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { TaxChargeService } from '@core/services/tax-charge.service';
import { TaxChargeTypeService } from '@core/services/tax-charge-type.service';
import { TaxChargeTypeModel } from '@core/models/tax-charge-type.model';

@Component({
  selector: 'app-create-tax-charge',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './create-tax-charge.html',
  styleUrls: ['./create-tax-charge.scss'],
})
export class CreateTaxCharge implements OnInit {
  form!: FormGroup;
  isSubmitting = false;
  isLoadingTypes = false;
  errorMessage: string | null = null;
  isEditMode = false;
  taxChargeId: string | number | null = null;

  taxChargeTypeList: TaxChargeTypeModel[] = [];

  constructor(
    private fb: NonNullableFormBuilder,
    private taxChargeService: TaxChargeService,
    private taxChargeTypeService: TaxChargeTypeService,
    private router: Router,
    private route: ActivatedRoute,
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.loadTaxChargeTypes();
    this.checkEditMode();
  }

  private initForm(): void {
    this.form = this.fb.group({
      id: [null],
      taxCode: ['', [Validators.required]],
      taxName: ['', [Validators.required]],
      taxChargeTypeId: [null, [Validators.required]],
      percentValue: [0, [Validators.required, Validators.min(0)]],
      description: [''],
      companyId: ['1', [Validators.required]],
      createdAt: [new Date().toISOString()],
      updatedAt: [new Date().toISOString()],
    });
  }

  private loadTaxChargeTypes(): void {
    this.isLoadingTypes = true;
    this.taxChargeTypeService.getAll().subscribe({
      next: (response: any) => {
        if (Array.isArray(response)) {
          this.taxChargeTypeList = response;
        } else if (response && Array.isArray(response.data)) {
          this.taxChargeTypeList = response.data;
        } else if (response && Array.isArray(response.content)) {
          this.taxChargeTypeList = response.content;
        } else {
          this.taxChargeTypeList = [];
        }
        this.isLoadingTypes = false;
      },
      error: (err) => {
        console.error('Erro ao carregar tipos de taxas e encargos:', err);
        this.errorMessage = 'Não foi possível listar os tipos.';
        this.isLoadingTypes = false;
      },
    });
  }

  private checkEditMode(): void {
    this.taxChargeId = this.route.snapshot.paramMap.get('id');

    if (this.taxChargeId) {
      this.isEditMode = true;
      this.isSubmitting = true;

      this.taxChargeService.getById(this.taxChargeId).subscribe({
        next: (data) => {
          if (data) {
            this.form.patchValue(data);
          }
          this.isSubmitting = false;
        },
        error: (err) => {
          console.error('Erro ao obter taxa/encargo:', err);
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

    if (this.isEditMode && this.taxChargeId) {
      this.taxChargeService
        .update(this.taxChargeId, this.form.value)
        .subscribe({
          next: () => this.handleSuccess(),
          error: (err) => this.handleError(err),
        });
    } else {
      this.taxChargeService.create(this.form.value).subscribe({
        next: () => this.handleSuccess(),
        error: (err) => this.handleError(err),
      });
    }
  }

  private handleSuccess(): void {
    this.isSubmitting = false;
    this.router.navigate(['/hcm/configuracoes/taxas-encargos']);
  }

  private handleError(err: any): void {
    console.error('Erro ao salvar taxa/encargo:', err);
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
