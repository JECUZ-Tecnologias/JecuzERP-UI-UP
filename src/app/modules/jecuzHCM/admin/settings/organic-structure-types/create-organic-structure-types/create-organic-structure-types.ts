import { Component, OnInit } from '@angular/core';

import {
  ReactiveFormsModule,
  Validators,
  NonNullableFormBuilder,
  FormGroup,
} from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { OrganicStructureTypesService } from '@core/services/organic-structure-types.service';
import { JobRoleTypeService } from '@core/services/job-role-type.service';
import { JobModel } from '@core/models/job.model';
import { ApiUtilsService } from '@core/shared/utils/api-utils.service';

@Component({
  selector: 'app-create-organic-structure-types',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './create-organic-structure-types.html',
  styleUrls: ['./create-organic-structure-types.scss'],
})
export class CreateOrganicStructureTypes implements OnInit {
  form!: FormGroup;
  isSubmitting = false;
  isLoading = false;
  errorMessage: string | null = null;

  // Estado para controlo do modo de Edição vs Criação
  isEditMode = false;
  typeId: string | number | null = null;
  jobList: JobModel[] = [];

  constructor(
    private fb: NonNullableFormBuilder,
    private organicStructureTypesService: OrganicStructureTypesService,
    private JobRoleTypeService: JobRoleTypeService,
    private router: Router,
    private route: ActivatedRoute,
    private apiUtils: ApiUtilsService,
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.checkEditMode();
    this.loadJobs();
  }

  private initForm(): void {
    this.form = this.fb.group({
      id: [null],
      name: this.fb.control('', [Validators.required, Validators.minLength(2)]),
      description: [''],
      code: ['', [Validators.required]],
      createdAt: this.fb.control(new Date().toISOString()),
      updatedAt: this.fb.control(new Date().toISOString()),
      isDeleted: this.fb.control(false),
      companyId: ['1', [Validators.required]],
      deletedAt: this.fb.control(null),
      uuid: [crypto.randomUUID()],
      hierarchicalLevel: ['1', [Validators.required]],
      jobRoleTypeId: [''],
    });
  }

  // Verifica se existe um ID presente na rota ativa e popula o formulário
  private checkEditMode(): void {
    this.typeId = this.route.snapshot.paramMap.get('id');

    if (this.typeId) {
      this.isEditMode = true;
      this.isSubmitting = true;

      this.organicStructureTypesService.getAll().subscribe({
        next: (types) => {
          const typeData = types.find(
            (t) => String(t.id) === String(this.typeId),
          );
          if (typeData) {
            this.form.patchValue(typeData);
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

    // Desvia a operação com base no estado do formulário (Edit vs Create)
    if (this.isEditMode && this.typeId) {
      this.organicStructureTypesService
        .update(this.typeId, this.form.value)
        .subscribe({
          next: () => this.handleSuccess(),
          error: (err) => this.handleError(err),
        });
    } else {
      this.organicStructureTypesService.create(this.form.value).subscribe({
        next: () => this.handleSuccess(),
        error: (err) => this.handleError(err),
      });
    }
  }

  loadJobs(): void {
    this.JobRoleTypeService.getAll().subscribe({
      next: (response: any) => {
        const list: JobModel[] = this.apiUtils.extractData<JobModel>(response);
        this.jobList = list;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erro ao carregar tipos de estrutura orgânica:', err);
        this.jobList = [];
        this.isLoading = false;
      },
    });
  }
  private handleSuccess(): void {
    this.isSubmitting = false;
    this.router.navigate(['/hcm/configuracoes/tipos-estrutura-organica']);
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
