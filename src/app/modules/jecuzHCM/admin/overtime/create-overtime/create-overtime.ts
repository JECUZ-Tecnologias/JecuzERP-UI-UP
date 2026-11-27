import { Component, OnInit } from '@angular/core';

import {
  ReactiveFormsModule,
  Validators,
  NonNullableFormBuilder,
  FormGroup,
} from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { OvertimeService } from '@core/services/overtime.service';
import { OvertimeTypeService } from '@core/services/overtime-type.service';
import { OvertimeTypeModel } from '@core/models/overtime-type.model';

@Component({
  selector: 'app-create-overtime',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './create-overtime.html',
  styleUrls: ['./create-overtime.scss'],
})
export class CreateOvertime implements OnInit {
  form!: FormGroup;
  isSubmitting = false;
  isLoadingTypes = false;
  errorMessage: string | null = null;
  isEditMode = false;
  overtimeId: string | number | null = null;

  overtimeTypeList: OvertimeTypeModel[] = [];

  constructor(
    private fb: NonNullableFormBuilder,
    private overtimeService: OvertimeService,
    private overtimeTypeService: OvertimeTypeService,
    private router: Router,
    private route: ActivatedRoute,
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.loadOvertimeTypes();
    this.checkEditMode();
  }

  private initForm(): void {
    this.form = this.fb.group({
      id: [null],
      referenceDate: [new Date().toISOString(), [Validators.required]],
      hoursDec: [0, [Validators.required, Validators.min(0)]],
      overtimeType: this.fb.group({
        id: [null, [Validators.required]],
        code: [''],
        description: [''],
        multiplier: [0],
        companyId: ['1'],
        createdAt: [new Date().toISOString()],
        updatedAt: [new Date().toISOString()],
      }),
      approved: [true, [Validators.required]],
      remarks: [''],
      companyId: ['1', [Validators.required]],
      createdAt: [new Date().toISOString()],
      updatedAt: [new Date().toISOString()],
    });
  }

  private loadOvertimeTypes(): void {
    this.isLoadingTypes = true;
    this.overtimeTypeService.getAll().subscribe({
      next: (response: any) => {
        if (Array.isArray(response)) {
          this.overtimeTypeList = response;
        } else if (response && Array.isArray(response.data)) {
          this.overtimeTypeList = response.data;
        } else if (response && Array.isArray(response.content)) {
          this.overtimeTypeList = response.content;
        } else {
          this.overtimeTypeList = [];
        }
        this.isLoadingTypes = false;
      },
      error: (err) => {
        console.error('Erro ao carregar tipos de horas extraordinárias:', err);
        this.errorMessage = 'Não foi possível listar os tipos.';
        this.isLoadingTypes = false;
      },
    });
  }

  private checkEditMode(): void {
    this.overtimeId = this.route.snapshot.paramMap.get('id');

    if (this.overtimeId) {
      this.isEditMode = true;
      this.isSubmitting = true;

      this.overtimeService.getById(this.overtimeId).subscribe({
        next: (data) => {
          if (data) {
            this.form.patchValue(data);
          }
          this.isSubmitting = false;
        },
        error: (err) => {
          console.error('Erro ao obter hora extraordinária:', err);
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

    if (this.isEditMode && this.overtimeId) {
      this.overtimeService.update(this.overtimeId, this.form.value).subscribe({
        next: () => this.handleSuccess(),
        error: (err) => this.handleError(err),
      });
    } else {
      this.overtimeService.create(this.form.value).subscribe({
        next: () => this.handleSuccess(),
        error: (err) => this.handleError(err),
      });
    }
  }

  private handleSuccess(): void {
    this.isSubmitting = false;
    this.router.navigate(['/hcm/configuracoes/horas-extraordinarias']);
  }

  private handleError(err: any): void {
    console.error('Erro ao salvar hora extraordinária:', err);
    this.errorMessage =
      err.error?.message ||
      'Ocorreu um erro ao processar a operação. Tente novamente.';
    this.isSubmitting = false;
  }

  isInvalid(controlName: string): boolean {
    const control = this.form.get(controlName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  isNestedInvalid(groupName: string, controlName: string): boolean {
    const control = this.form.get(`${groupName}.${controlName}`);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }
}
