import { Component, OnInit } from '@angular/core';

import {
  ReactiveFormsModule,
  Validators,
  NonNullableFormBuilder,
  FormGroup,
} from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { VacationService } from '@core/services/vacation.service';
import { VacationStatusService } from '@core/services/vacation-status.service';
import { VacationStatusModel } from '@core/models/vacation-status.model';

@Component({
  selector: 'app-create-vacation',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './create-vacation.html',
  styleUrls: ['./create-vacation.scss'],
})
export class CreateVacation implements OnInit {
  form!: FormGroup;
  isSubmitting = false;
  isLoadingStatuses = false;
  errorMessage: string | null = null;
  isEditMode = false;
  vacationId: string | number | null = null;

  vacationStatusList: VacationStatusModel[] = [];

  constructor(
    private fb: NonNullableFormBuilder,
    private vacationService: VacationService,
    private vacationStatusService: VacationStatusService,
    private router: Router,
    private route: ActivatedRoute,
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.loadVacationStatuses();
    this.checkEditMode();
  }

  private initForm(): void {
    this.form = this.fb.group({
      id: [null],
      startDate: ['', [Validators.required]],
      endDate: ['', [Validators.required]],
      businessDays: [0, [Validators.required, Validators.min(1)]],
      vacationStatusId: [null, [Validators.required]],
      requestDate: [new Date().toISOString(), [Validators.required]],
      companyId: ['1', [Validators.required]],
      createdAt: [new Date().toISOString()],
      updatedAt: [new Date().toISOString()],
    });
  }

  private loadVacationStatuses(): void {
    this.isLoadingStatuses = true;
    this.vacationStatusService.getAll().subscribe({
      next: (response: any) => {
        if (Array.isArray(response)) {
          this.vacationStatusList = response;
        } else if (response && Array.isArray(response.data)) {
          this.vacationStatusList = response.data;
        } else if (response && Array.isArray(response.content)) {
          this.vacationStatusList = response.content;
        } else {
          this.vacationStatusList = [];
        }
        this.isLoadingStatuses = false;
      },
      error: (err) => {
        console.error('Erro ao carregar estados de férias:', err);
        this.errorMessage = 'Não foi possível listar os estados.';
        this.isLoadingStatuses = false;
      },
    });
  }

  private checkEditMode(): void {
    this.vacationId = this.route.snapshot.paramMap.get('id');

    if (this.vacationId) {
      this.isEditMode = true;
      this.isSubmitting = true;

      this.vacationService.getById(this.vacationId).subscribe({
        next: (data) => {
          if (data) {
            this.form.patchValue(data);
          }
          this.isSubmitting = false;
        },
        error: (err) => {
          console.error('Erro ao obter dados de férias:', err);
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

    if (this.isEditMode && this.vacationId) {
      this.vacationService.update(this.vacationId, this.form.value).subscribe({
        next: () => this.handleSuccess(),
        error: (err) => this.handleError(err),
      });
    } else {
      this.vacationService.create(this.form.value).subscribe({
        next: () => this.handleSuccess(),
        error: (err) => this.handleError(err),
      });
    }
  }

  private handleSuccess(): void {
    this.isSubmitting = false;
    this.router.navigate(['/hcm/ferias']);
  }

  private handleError(err: any): void {
    console.error('Erro ao salvar férias:', err);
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
