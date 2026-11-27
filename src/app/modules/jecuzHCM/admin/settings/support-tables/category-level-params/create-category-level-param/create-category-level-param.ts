import { Component, OnInit } from '@angular/core';

import {
  ReactiveFormsModule,
  Validators,
  NonNullableFormBuilder,
  FormGroup,
  AbstractControl,
} from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { CategoryLevelParamService } from '@core/services/category-level-param.service';
import { CategoryLevelService } from '@core/services/category-level.service';
import { CategoryLevelModel } from '@core/models/category-level.model';
import { PayrollParamModel } from '@core/models/payroll-param.model';
import { PayrollParamService } from '@core/services/payroll-param.service';

@Component({
  selector: 'app-create-category-level-param',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './create-category-level-param.html',
})
export class CreateCategoryLevelParam implements OnInit {
  form!: FormGroup;
  isSubmitting = false;
  isLoadingData = false;
  errorMessage: string | null = null;
  isEditMode = false;
  paramId: string | number | null = null;

  // Catálogos dinâmicos
  categoryLevelsList: CategoryLevelModel[] = [];

  payrollParams: PayrollParamModel[] = [];

  constructor(
    private fb: NonNullableFormBuilder,
    private levelParamService: CategoryLevelParamService,
    private CategoryLevelService: CategoryLevelService,
    private payrollParamService: PayrollParamService,
    private router: Router,
    private route: ActivatedRoute,
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.checkEditMode();
    this.loadCategoryLevels();
    this.loadParams();
  }

  private initForm(): void {
    this.form = this.fb.group({
      id: [null],
      categoryLevelId: [null, [Validators.required]],
      payrollParamId: [null, [Validators.required]],
      description: ['', [Validators.required, Validators.minLength(3)]],
      observation: [''],
      companyId: [9007199254740991, [Validators.required]],
      createdAt: [new Date().toISOString()],
      updatedAt: [new Date().toISOString()],
    });
  }

  loadCategoryLevels(): void {
    this.isLoadingData = true;
    this.CategoryLevelService.getAll().subscribe({
      next: (response: any) => {
        let list: CategoryLevelModel[] = [];

        if (Array.isArray(response)) {
          list = response;
        } else if (response && Array.isArray(response.data)) {
          list = response.data;
        } else if (response && Array.isArray(response.content)) {
          list = response.content;
        }

        this.categoryLevelsList = list;
        this.isLoadingData = false;
      },
      error: (err) => {
        console.error('Erro ao carregar níveis de categorias:', err);
        this.categoryLevelsList = [];
        this.isLoadingData = false;
      },
    });
  }

  loadParams(): void {
    this.isLoadingData = true;
    this.payrollParamService.getAll().subscribe({
      next: (response: any) => {
        let list: PayrollParamModel[] = [];

        if (Array.isArray(response)) {
          list = response;
        } else if (response && Array.isArray(response.data)) {
          list = response.data;
        } else if (response && Array.isArray(response.content)) {
          list = response.content;
        }

        this.payrollParams = list;
        this.isLoadingData = false;
      },
      error: (err) => {
        console.error('Erro ao carregar parâmetros salariais:', err);
        this.isLoadingData = false;
      },
    });
  }

  private checkEditMode(): void {
    this.paramId = this.route.snapshot.paramMap.get('id');
    if (this.paramId) {
      this.isEditMode = true;
      this.isSubmitting = true;

      this.levelParamService.getById(this.paramId).subscribe({
        next: (data) => {
          if (data) this.form.patchValue(data);
          this.isSubmitting = false;
        },
        error: (err) => {
          console.error('Erro ao carregar parâmetro:', err);
          this.errorMessage = 'Não foi possível carregar os dados para edição.';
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
      this.levelParamService.update(this.paramId, this.form.value).subscribe({
        next: () => this.handleSuccess(),
        error: (err) => this.handleError(err),
      });
    } else {
      this.levelParamService.create(this.form.value).subscribe({
        next: () => this.handleSuccess(),
        error: (err) => this.handleError(err),
      });
    }
  }

  private handleSuccess(): void {
    this.isSubmitting = false;
    this.router.navigate(['/hcm/configuracoes/parametros-niveis']);
  }

  private handleError(err: any): void {
    this.errorMessage = err.error?.message || 'Erro ao processar mapeamento.';
    this.isSubmitting = false;
  }

  isInvalid(controlName: string): boolean {
    const control = this.form.get(controlName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }
}
