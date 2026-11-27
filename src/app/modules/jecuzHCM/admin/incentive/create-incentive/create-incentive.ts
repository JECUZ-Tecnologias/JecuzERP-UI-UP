import { Component, OnInit } from '@angular/core';

import {
  ReactiveFormsModule,
  Validators,
  NonNullableFormBuilder,
  FormGroup,
} from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { IncentiveService } from '@core/services/incentive.service';

interface MonthOption {
  value: number;
  name: string;
}

@Component({
  selector: 'app-create-incentive',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './create-incentive.html',
  styleUrls: ['./create-incentive.scss'],
})
export class CreateIncentive implements OnInit {
  form!: FormGroup;
  isSubmitting = false;
  errorMessage: string | null = null;
  isEditMode = false;
  incentiveId: string | number | null = null;

  monthsList: MonthOption[] = [
    { value: 1, name: 'Janeiro' },
    { value: 2, name: 'Fevereiro' },
    { value: 3, name: 'Março' },
    { value: 4, name: 'Abril' },
    { value: 5, name: 'Maio' },
    { value: 6, name: 'Junho' },
    { value: 7, name: 'Julho' },
    { value: 8, name: 'Agosto' },
    { value: 9, name: 'Setembro' },
    { value: 10, name: 'Outubro' },
    { value: 11, name: 'Novembro' },
    { value: 12, name: 'Dezembro' },
  ];

  constructor(
    private fb: NonNullableFormBuilder,
    private incentiveService: IncentiveService,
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
      referenceMonth: [
        new Date().getMonth() + 1,
        [Validators.required, Validators.min(1), Validators.max(12)],
      ],
      referenceYear: [
        new Date().getFullYear(),
        [Validators.required, Validators.min(2000)],
      ],
      type: ['', [Validators.required]],
      amount: [0, [Validators.required, Validators.min(0)]],
      criteria: ['', [Validators.required]],
      companyId: ['1', [Validators.required]],
      createdAt: [new Date().toISOString()],
      updatedAt: [new Date().toISOString()],
    });
  }

  private checkEditMode(): void {
    this.incentiveId = this.route.snapshot.paramMap.get('id');

    if (this.incentiveId) {
      this.isEditMode = true;
      this.isSubmitting = true;

      this.incentiveService.getById(this.incentiveId).subscribe({
        next: (data) => {
          if (data) {
            this.form.patchValue(data);
          }
          this.isSubmitting = false;
        },
        error: (err) => {
          console.error('Erro ao obter incentivo:', err);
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

    if (this.isEditMode && this.incentiveId) {
      this.incentiveService
        .update(this.incentiveId, this.form.value)
        .subscribe({
          next: () => this.handleSuccess(),
          error: (err) => this.handleError(err),
        });
    } else {
      this.incentiveService.create(this.form.value).subscribe({
        next: () => this.handleSuccess(),
        error: (err) => this.handleError(err),
      });
    }
  }

  private handleSuccess(): void {
    this.isSubmitting = false;
    this.router.navigate(['/hcm/configuracoes/incentivos']);
  }

  private handleError(err: any): void {
    console.error('Erro ao salvar incentivo:', err);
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
