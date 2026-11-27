import { Component, OnInit } from '@angular/core';

import {
  ReactiveFormsModule,
  Validators,
  NonNullableFormBuilder,
  FormGroup,
} from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { StatusService } from '@core/services/status.service';
import { StatusTypeService } from '@core/services/status-type.service';
import { StatusTypeModel } from '@core/models/status-type.model';
import { ApiUtilsService } from '@core/shared/utils/api-utils.service';

@Component({
  selector: 'app-create-status',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './create-status.html',
  styleUrls: ['./create-status.scss'],
})
export class CreateStatus implements OnInit {
  form!: FormGroup;
  isSubmitting = false;
  isEditMode = false;
  statusId: string | number | null = null;
  statusTypes: StatusTypeModel[] = [];

  constructor(
    private fb: NonNullableFormBuilder,
    private statusService: StatusService,
    private statusTypeService: StatusTypeService,
    private router: Router,
    private route: ActivatedRoute,
    private apiUtils: ApiUtilsService,
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.loadStatusTypes();
    this.statusId = this.route.snapshot.paramMap.get('id');
    if (this.statusId) {
      this.isEditMode = true;
      this.loadStatus(this.statusId);
    }
  }

  private initForm(): void {
    this.form = this.fb.group({
      code: ['', [Validators.required]],
      name: ['', [Validators.required]],
      description: [''],
      statusTypeId: ['', [Validators.required]],
    });
  }
  private loadStatusTypes(): void {
    this.statusTypeService.getAll().subscribe({
      next: (response: any) => {
        this.statusTypes = this.apiUtils.extractData<StatusTypeModel>(response);
      },
      error: (err) => {
        console.error('Erro ao carregar tipos de status:', err);
        this.statusTypes = [];
      },
    });
  }

  private loadStatus(id: string | number): void {
    this.statusService.getById(id).subscribe({
      next: (data) => {
        // Garantir que o patchValue funcione corretamente
        const patchData = {
          code: data.code || '',
          name: data.name || '',
          description: data.description || '',
          statusTypeId: data.statusTypeId || '',
        };
        this.form.patchValue(patchData);
      },
      error: (err) => console.error('Erro ao carregar status:', err),
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;

    // Preparar os dados para envio
    const formData = { ...this.form.value };

    // Validar se statusTypeId tem um valor válido
    if (!formData.statusTypeId) {
      this.form.get('statusTypeId')?.setErrors({ required: true });
      this.form.get('statusTypeId')?.markAsTouched();
      this.isSubmitting = false;
      return;
    }

    // Converter statusTypeId para número se necessário
    formData.statusTypeId = Number(formData.statusTypeId);

    const request$ = this.isEditMode
      ? this.statusService.update(this.statusId!, formData)
      : this.statusService.create(formData);

    request$.subscribe({
      next: () => {
        this.isSubmitting = false;
        this.router.navigate(['/hcm/configuracoes/status']);
      },
      error: (err) => {
        console.error('Erro ao salvar status:', err);
        this.isSubmitting = false;
      },
    });
  }

  isInvalid(control: string) {
    return this.form.get(control)?.invalid && this.form.get(control)?.touched;
  }
}
