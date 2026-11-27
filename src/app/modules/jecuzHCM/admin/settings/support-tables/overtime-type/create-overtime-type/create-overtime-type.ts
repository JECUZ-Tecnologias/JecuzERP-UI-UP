import { Component, OnInit } from '@angular/core';

import {
  ReactiveFormsModule,
  Validators,
  NonNullableFormBuilder,
  FormGroup,
} from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { OvertimeTypeService } from '@core/services/overtime-type.service';

@Component({
  selector: 'app-create-overtime-type',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './create-overtime-type.html',
  styleUrls: ['./create-overtime-type.scss'],
})
export class CreateOvertimeType implements OnInit {
  form!: FormGroup;
  isSubmitting = false;
  errorMessage: string | null = null;

  isEditMode = false;
  typeId: string | number | null = null;

  constructor(
    private fb: NonNullableFormBuilder,
    private overtimeTypeService: OvertimeTypeService,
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
      description: [''],
      multiplier: [1, [Validators.required, Validators.min(0)]],
      companyId: ['1', [Validators.required]],
      createdAt: [new Date().toISOString()],
      updatedAt: [new Date().toISOString()],
    });
  }

  private checkEditMode(): void {
    this.typeId = this.route.snapshot.paramMap.get('id');

    if (this.typeId) {
      this.isEditMode = true;
      this.isSubmitting = true;

      this.overtimeTypeService.getById(this.typeId).subscribe({
        next: (data) => {
          if (data) {
            this.form.patchValue(data);
          }
          this.isSubmitting = false;
        },
        error: (err) => {
          console.error('Erro ao obter dados para edição:', err);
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

    if (this.isEditMode && this.typeId) {
      this.overtimeTypeService.update(this.typeId, this.form.value).subscribe({
        next: () => this.handleSuccess(),
        error: (err) => this.handleError(err),
      });
    } else {
      this.overtimeTypeService.create(this.form.value).subscribe({
        next: () => this.handleSuccess(),
        error: (err) => this.handleError(err),
      });
    }
  }

  private handleSuccess(): void {
    this.isSubmitting = false;
    this.router.navigate(['/hcm/configuracoes/tipos-horas-extras']);
  }

  private handleError(err: any): void {
    console.error('Erro ao salvar:', err);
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
