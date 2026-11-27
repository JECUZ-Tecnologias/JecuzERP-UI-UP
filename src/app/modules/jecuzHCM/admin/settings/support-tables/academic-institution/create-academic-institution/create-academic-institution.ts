import { Component, OnInit } from '@angular/core';

import {
  ReactiveFormsModule,
  Validators,
  NonNullableFormBuilder,
  FormGroup,
} from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { AcademicInstitutionService } from '@core/services/academic-institution.service';

@Component({
  selector: 'app-create-academic-institution',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './create-academic-institution.html',
  styleUrls: ['./create-academic-institution.scss'],
})
export class CreateAcademicInstitution implements OnInit {
  form!: FormGroup;
  isSubmitting = false;
  errorMessage: string | null = null;
  isEditMode = false;
  institutionId: string | number | null = null;

  constructor(
    private fb: NonNullableFormBuilder,
    private institutionService: AcademicInstitutionService,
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
      name: ['', [Validators.required, Validators.minLength(2)]],
      description: [''],
      countryId: [24, [Validators.required]], // Default ID para Angola ou correspondente
      contactNumber: [''],
      email: ['', [Validators.email]],
      website: [''],
      lonDeg: [0],
      latDeg: [0],
      companyId: ['9007199254740991', [Validators.required]],
      isDeleted: [false],
      createdAt: [new Date().toISOString()],
      updatedAt: [new Date().toISOString()],
      deletedAt: [null],
      uuid: ['3fa85f64-5717-4562-b3fc-2c963f66afa6', [Validators.required]],
    });
  }

  private checkEditMode(): void {
    this.institutionId = this.route.snapshot.paramMap.get('id');

    if (this.institutionId) {
      this.isEditMode = true;
      this.isSubmitting = true;

      this.institutionService.getById(this.institutionId).subscribe({
        next: (data) => {
          if (data) {
            this.form.patchValue(data);
          }
          this.isSubmitting = false;
        },
        error: (err) => {
          console.error('Erro ao obter instituição:', err);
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

    if (this.isEditMode && this.institutionId) {
      this.institutionService
        .update(this.institutionId, this.form.value)
        .subscribe({
          next: () => this.handleSuccess(),
          error: (err) => this.handleError(err),
        });
    } else {
      this.institutionService.create(this.form.value).subscribe({
        next: () => this.handleSuccess(),
        error: (err) => this.handleError(err),
      });
    }
  }

  private handleSuccess(): void {
    this.isSubmitting = false;
    this.router.navigate(['/hcm/configuracoes/instituicao-academicas']);
  }

  private handleError(err: any): void {
    console.error('Erro ao salvar instituição académica:', err);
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
