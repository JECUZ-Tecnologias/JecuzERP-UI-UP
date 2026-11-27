import { Component, OnInit } from '@angular/core';

import {
  ReactiveFormsModule,
  Validators,
  NonNullableFormBuilder,
  FormGroup,
} from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { ContractRenewalTypeService } from '@core/services/contract-renewal-type.service';
import { StatusService } from '@core/services/status.service';
import { StatusModel } from '@core/models/status.model';
import { ApiUtilsService } from '@core/shared/utils/api-utils.service';

@Component({
  selector: 'app-create-renewal-type',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './create-renewal-type.html',
})
export class CreateRenewalType implements OnInit {
  form!: FormGroup;
  isSubmitting = false;
  errorMessage: string | null = null;
  isEditMode = false;
  isLoadingStatus = false;
  renewalTypeId: string | number | null = null;
  statusList: StatusModel[] = [];

  constructor(
    private fb: NonNullableFormBuilder,
    private renewalService: ContractRenewalTypeService,
    private statusService: StatusService,
    private router: Router,
    private route: ActivatedRoute,
    private apiUtils: ApiUtilsService,
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.loadStatuses();
    this.checkEditMode();
  }

  private loadStatuses(): void {
    this.isLoadingStatus = true;
    this.statusService.getAll().subscribe({
      next: (response: any) => {
        const list: StatusModel[] =
          this.apiUtils.extractData<StatusModel>(response);
        this.statusList = list;
        this.isLoadingStatus = false;
      },
      error: (err) => {
        console.error('Erro ao carregar tipos:', err);
        this.statusList = [];
        this.isLoadingStatus = false;
      },
    });
  }

  private initForm(): void {
    this.form = this.fb.group({
      id: [null],
      code: ['', [Validators.required]],
      description: ['', [Validators.required, Validators.minLength(3)]],
      statusId: ['', [Validators.required]],
      companyId: [1, [Validators.required]],
      createdAt: [new Date().toISOString()],
      updatedAt: [new Date().toISOString()],
    });
  }

  private checkEditMode(): void {
    this.renewalTypeId = this.route.snapshot.paramMap.get('id');

    if (this.renewalTypeId) {
      this.isEditMode = true;
      this.isSubmitting = true;

      this.renewalService.getById(this.renewalTypeId).subscribe({
        next: (data) => {
          if (data) this.form.patchValue(data);
          this.isSubmitting = false;
        },
        error: (err) => {
          console.error('Erro ao obter tipo de renovação:', err);
          this.errorMessage = 'Impossível carregar os dados desta renovação.';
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

    this.renewalService.save(this.form.value).subscribe({
      next: () => this.handleSuccess(),
      error: (err) => this.handleError(err),
    });
  }

  private handleSuccess(): void {
    this.isSubmitting = false;
    this.router.navigate(['/hcm/configuracoes/tipos-renovacao']);
  }

  private handleError(err: any): void {
    console.error('Erro ao guardar tipo de renovação:', err);
    this.errorMessage =
      err.error?.message || 'Erro de persistência no servidor.';
    this.isSubmitting = false;
  }

  isInvalid(controlName: string): boolean {
    const control = this.form.get(controlName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }
}
