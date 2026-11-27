import { Component, OnInit } from '@angular/core';

import {
  ReactiveFormsModule,
  Validators,
  NonNullableFormBuilder,
  FormGroup,
} from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { VacationStatusService } from '@core/services/vacation-status.service';
import { StatusService } from '@core/services/status.service';
import { StatusModel } from '@core/models/status.model';
import { ApiUtilsService } from '@core/shared/utils/api-utils.service';

@Component({
  selector: 'app-create-vacation-status',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './create-vacation-status.html',
  styleUrls: ['./create-vacation-status.scss'],
})
export class CreateVacationStatus implements OnInit {
  form!: FormGroup;
  isSubmitting = false;
  isLoadingStatuses = false;
  errorMessage: string | null = null;
  isEditMode = false;
  statusId: string | number | null = null;
  statusList: StatusModel[] = [];

  constructor(
    private fb: NonNullableFormBuilder,
    private vacationStatusService: VacationStatusService,
    private statusService: StatusService,
    private router: Router,
    private route: ActivatedRoute,
    private apiUtils: ApiUtilsService,
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.checkEditMode();
    this.loadStatuses();
  }

  private initForm(): void {
    this.form = this.fb.group({
      id: [null],
      code: ['', [Validators.required]],
      description: [''],
      statusId: [null, [Validators.required]],
      companyId: ['1', [Validators.required]],
      createdAt: [new Date().toISOString()],
      updatedAt: [new Date().toISOString()],
    });
  }

  private loadStatuses(): void {
    this.isLoadingStatuses = true;
    this.statusService.getAll().subscribe({
      next: (response: any) => {
        this.statusList = this.apiUtils.extractData(response);
        this.isLoadingStatuses = false;
      },
      error: (err) => {
        console.error('Erro ao carregar lista de estados:', err);
        this.errorMessage = 'Não foi possível listar os estados.';
        this.statusList = [];
        this.isLoadingStatuses = false;
      },
    });
  }

  private checkEditMode(): void {
    this.statusId = this.route.snapshot.paramMap.get('id');

    if (this.statusId) {
      this.isEditMode = true;
      this.isSubmitting = true;

      this.vacationStatusService.getById(this.statusId).subscribe({
        next: (data) => {
          if (data) {
            this.form.patchValue(data);
          }
          this.isSubmitting = false;
        },
        error: (err) => {
          console.error('Erro ao obter status de férias:', err);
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

    if (this.isEditMode && this.statusId) {
      this.vacationStatusService
        .update(this.statusId, this.form.value)
        .subscribe({
          next: () => this.handleSuccess(),
          error: (err) => this.handleError(err),
        });
    } else {
      this.vacationStatusService.create(this.form.value).subscribe({
        next: () => this.handleSuccess(),
        error: (err) => this.handleError(err),
      });
    }
  }

  private handleSuccess(): void {
    this.isSubmitting = false;
    this.router.navigate(['/hcm/configuracoes/status-ferias']);
  }

  private handleError(err: any): void {
    console.error('Erro ao salvar status de férias:', err);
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
