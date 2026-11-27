import { Component, OnInit } from '@angular/core';

import {
  ReactiveFormsModule,
  Validators,
  NonNullableFormBuilder,
  FormGroup,
} from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { CategoryService } from '@core/services/category.service';
import { JobService } from '@core/services/job.service';
import { JobModel } from '@core/models/job.model';

@Component({
  selector: 'app-create-category',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './create-category.html',
})
export class CreateCategory implements OnInit {
  form!: FormGroup;
  isSubmitting = false;
  isLoadingRoles = false;
  errorMessage: string | null = null;
  isEditMode = false;
  categoryId: string | number | null = null;

  jobRoles: JobModel[] = [];

  constructor(
    private fb: NonNullableFormBuilder,
    private categoryService: CategoryService,
    private jobService: JobService,
    private router: Router,
    private route: ActivatedRoute,
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.loadJobRoles();
    this.checkEditMode();
  }

  private initForm(): void {
    this.form = this.fb.group({
      id: [null],
      code: ['', [Validators.required]],
      nome: ['', [Validators.required, Validators.minLength(2)]],
      description: [''],
      jobRoleId: [null, [Validators.required]],
      companyId: [1, [Validators.required]],
      createdAt: [new Date().toISOString()],
      updatedAt: [new Date().toISOString()],
    });
  }

  /**
   * Carrega dinamicamente a listagem de funções (Job Roles) para o dropdown
   */
  private loadJobRoles(): void {
    this.isLoadingRoles = true;
    this.jobService.getAll().subscribe({
      next: (response: any) => {
        // Tratamento flexível idêntico aos anteriores para paginação ou arrays puros
        if (Array.isArray(response)) {
          this.jobRoles = response;
        } else if (response && Array.isArray(response.data)) {
          this.jobRoles = response.data;
        } else if (response && Array.isArray(response.content)) {
          this.jobRoles = response.content;
        }
        this.isLoadingRoles = false;
      },
      error: (err) => {
        console.error('Erro ao carregar funções organizacionais:', err);
        this.errorMessage = 'Não foi possível listar as Funções/Cargos.';
        this.isLoadingRoles = false;
      },
    });
  }

  private checkEditMode(): void {
    this.categoryId = this.route.snapshot.paramMap.get('id');

    if (this.categoryId) {
      this.isEditMode = true;
      this.isSubmitting = true;

      this.categoryService.getById(this.categoryId).subscribe({
        next: (data) => {
          if (data) {
            this.form.patchValue(data);
          }
          this.isSubmitting = false;
        },
        error: (err) => {
          console.error('Erro ao obter categoria:', err);
          this.errorMessage = 'Impossível carregar os metadados da categoria.';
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

    if (this.isEditMode && this.categoryId) {
      this.categoryService.update(this.categoryId, this.form.value).subscribe({
        next: () => this.handleSuccess(),
        error: (err) => this.handleError(err),
      });
    } else {
      this.categoryService.create(this.form.value).subscribe({
        next: () => this.handleSuccess(),
        error: (err) => this.handleError(err),
      });
    }
  }

  private handleSuccess(): void {
    this.isSubmitting = false;
    this.router.navigate(['/hcm/configuracoes/categorias']);
  }

  private handleError(err: any): void {
    console.error('Erro ao guardar categoria:', err);
    this.errorMessage = err.error?.message || 'Erro inesperado do servidor.';
    this.isSubmitting = false;
  }

  isInvalid(controlName: string): boolean {
    const control = this.form.get(controlName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }
}
