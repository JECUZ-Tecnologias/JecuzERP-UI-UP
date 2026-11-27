import { Component, OnInit } from '@angular/core';

import {
  ReactiveFormsModule,
  Validators,
  NonNullableFormBuilder,
  FormGroup,
  ValidatorFn,
  AbstractControl,
} from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { CategoryLevelService } from '@core/services/category-level.service';
import { CategoryService } from '@core/services/category.service';

@Component({
  selector: 'app-create-category-level',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './create-category-level.html',
})
export class CreateCategoryLevel implements OnInit {
  form!: FormGroup;
  isSubmitting = false;
  isLoadingCategories = false;
  errorMessage: string | null = null;
  isEditMode = false;
  levelId: string | number | null = null;

  categories: any[] = [];

  constructor(
    private fb: NonNullableFormBuilder,
    private categoryLevelService: CategoryLevelService,
    private categoryService: CategoryService,
    private router: Router,
    private route: ActivatedRoute,
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.loadCategories();
    this.checkEditMode();
  }

  private initForm(): void {
    this.form = this.fb.group(
      {
        id: [null],
        categoryId: [null, [Validators.required]],
        code: ['', [Validators.required]],
        name: ['', [Validators.required, Validators.minLength(2)]],
        description: [''],
        minSalary: [0, [Validators.required, Validators.min(0)]],
        maxSalary: [0, [Validators.required, Validators.min(0)]],
        companyId: [1, [Validators.required]],
        createdAt: [new Date().toISOString()],
        updatedAt: [new Date().toISOString()],
      },
      { validators: this.salaryRangeValidator },
    );
  }

  /**
   * Validador cross-field com tipagem explícita para consistência da grelha salarial
   */
  private salaryRangeValidator: ValidatorFn = (
    group: AbstractControl,
  ): { invalidRange: boolean } | null => {
    const min = group.get('minSalary')?.value;
    const max = group.get('maxSalary')?.value;

    if (min !== null && max !== null && max < min) {
      return { invalidRange: true };
    }
    return null;
  };

  private loadCategories(): void {
    this.isLoadingCategories = true;
    this.categoryService.getAll().subscribe({
      next: (response: any) => {
        if (Array.isArray(response)) {
          this.categories = response;
        } else if (response && Array.isArray(response.data)) {
          this.categories = response.data;
        } else if (response && Array.isArray(response.content)) {
          this.categories = response.content;
        }
        this.isLoadingCategories = false;
      },
      error: (err) => {
        console.error('Erro ao obter categorias para o escalão:', err);
        this.errorMessage = 'Impossível carregar o catálogo de categorias.';
        this.isLoadingCategories = false;
      },
    });
  }

  private checkEditMode(): void {
    this.levelId = this.route.snapshot.paramMap.get('id');

    if (this.levelId) {
      this.isEditMode = true;
      this.isSubmitting = true;

      this.categoryLevelService.getById(this.levelId).subscribe({
        next: (data) => {
          if (data) {
            this.form.patchValue(data);
          }
          this.isSubmitting = false;
        },
        error: (err) => {
          console.error('Erro ao obter nível de categoria:', err);
          this.errorMessage =
            'Não foi possível recuperar os dados de salário deste nível.';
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

    if (this.isEditMode && this.levelId) {
      this.categoryLevelService
        .update(this.levelId, this.form.value)
        .subscribe({
          next: () => this.handleSuccess(),
          error: (err) => this.handleError(err),
        });
    } else {
      this.categoryLevelService.create(this.form.value).subscribe({
        next: () => this.handleSuccess(),
        error: (err) => this.handleError(err),
      });
    }
  }

  private handleSuccess(): void {
    this.isSubmitting = false;
    this.router.navigate(['/hcm/configuracoes/categorias-pagamento']);
  }

  private handleError(err: any): void {
    console.error('Erro ao salvar escalão salarial:', err);
    this.errorMessage =
      err.error?.message || 'Erro de processamento no servidor.';
    this.isSubmitting = false;
  }

  isInvalid(controlName: string): boolean {
    const control = this.form.get(controlName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }
}
