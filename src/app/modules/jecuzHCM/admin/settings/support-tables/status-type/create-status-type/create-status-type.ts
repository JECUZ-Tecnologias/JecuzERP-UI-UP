import { Component, OnInit } from '@angular/core';

import {
  ReactiveFormsModule,
  Validators,
  NonNullableFormBuilder,
  FormGroup,
} from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { StatusTypeService } from '@core/services/status-type.service';

@Component({
  selector: 'app-create-status-type',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './create-status-type.html',
  styleUrls: ['./create-status-type.scss'],
})
export class CreateStatusType implements OnInit {
  form!: FormGroup;
  isSubmitting = false;
  errorMessage: string | null = null;
  isEditMode = false;
  statusTypeId: string | number | null = null;

  constructor(
    private fb: NonNullableFormBuilder,
    private statusTypeService: StatusTypeService,
    private router: Router,
    private route: ActivatedRoute,
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.statusTypeId = this.route.snapshot.paramMap.get('id');
    if (this.statusTypeId) {
      this.isEditMode = true;
      this.loadStatusType(this.statusTypeId);
    }
  }

  private initForm(): void {
    this.form = this.fb.group({
      id: [null],
      code: this.fb.control('', [Validators.required, Validators.minLength(2)]),
      name: this.fb.control('', [Validators.required, Validators.minLength(2)]),
      createdAt: this.fb.control(new Date().toISOString()),
      updatedAt: this.fb.control(new Date().toISOString()),
    });
  }

  private loadStatusType(id: string | number): void {
    this.isSubmitting = true;
    this.statusTypeService.getById(id).subscribe({
      next: (data) => {
        this.form.patchValue(data);
        this.isSubmitting = false;
      },
      error: () => {
        this.errorMessage = 'Erro ao carregar dados.';
        this.isSubmitting = false;
      },
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    const action$ = this.isEditMode
      ? this.statusTypeService.update(
          this.statusTypeId!,
          this.form.getRawValue(),
        )
      : this.statusTypeService.create(this.form.getRawValue());

    action$.subscribe({
      next: () => this.router.navigate(['/hcm/configuracoes/tipos-status']),
      error: (err) => {
        this.errorMessage = 'Erro ao processar operação.';
        this.isSubmitting = false;
      },
    });
  }

  isInvalid(controlName: string): boolean {
    const control = this.form.get(controlName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }
}
