import { Component, OnInit } from '@angular/core';

import {
  ReactiveFormsModule,
  Validators,
  NonNullableFormBuilder,
  FormGroup,
} from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { MaritalStatusService } from '@core/services/marital-status.service';

@Component({
  selector: 'app-create-marital-status',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './create-marital-status.html',
})
export class CreateMaritalStatus implements OnInit {
  form!: FormGroup;
  isSubmitting = false;
  errorMessage: string | null = null;
  isEditMode = false;
  statusId: string | number | null = null;

  constructor(
    private fb: NonNullableFormBuilder,
    private maritalStatusService: MaritalStatusService,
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
      code: ['', [Validators.required]],
      description: ['', [Validators.required, Validators.minLength(2)]],
      companyId: ['9007199254740991', [Validators.required]],
      isDeleted: [false],
      createdAt: [new Date().toISOString()],
      updatedAt: [new Date().toISOString()],
      deletedAt: [null],
      uuid: ['3fa85f64-5717-4562-b3fc-2c963f66afa6', [Validators.required]],
    });
  }

  private checkEditMode(): void {
    this.statusId = this.route.snapshot.paramMap.get('id');

    if (this.statusId) {
      this.isEditMode = true;
      this.isSubmitting = true;

      this.maritalStatusService.getById(this.statusId).subscribe({
        next: (data) => {
          if (data) {
            this.form.patchValue(data);
          }
          this.isSubmitting = false;
        },
        error: (err) => {
          console.error('Erro ao obter estado civil:', err);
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

    if (this.isEditMode && this.statusId) {
      this.maritalStatusService
        .update(this.statusId, this.form.value)
        .subscribe({
          next: () => this.handleSuccess(),
          error: (err) => this.handleError(err),
        });
    } else {
      this.maritalStatusService.create(this.form.value).subscribe({
        next: () => this.handleSuccess(),
        error: (err) => this.handleError(err),
      });
    }
  }

  private handleSuccess(): void {
    this.isSubmitting = false;
    this.router.navigate(['/hcm/configuracoes/estado-civil']);
  }

  private handleError(err: any): void {
    console.error('Erro ao salvar estado civil:', err);
    this.errorMessage =
      err.error?.message || 'Ocorreu um erro ao processar a operação.';
    this.isSubmitting = false;
  }

  isInvalid(controlName: string): boolean {
    const control = this.form.get(controlName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }
}
