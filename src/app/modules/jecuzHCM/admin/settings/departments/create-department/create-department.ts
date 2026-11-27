import { Component, OnInit } from '@angular/core';

import {
  ReactiveFormsModule,
  Validators,
  NonNullableFormBuilder,
  FormGroup,
} from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { OrganicStructureService } from '@core/services/organic-structure.service';
import { OrganicStructureTypesService } from '@core/services/organic-structure-types.service';
import { OrganicStructureType } from '@core/models/organic-structure-type.model';
import { ApiUtilsService } from '@core/shared/utils/api-utils.service';

@Component({
  selector: 'app-create-department',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './create-department.html',
  styleUrls: ['./create-department.scss'],
})
export class CreateDepartment implements OnInit {
  form!: FormGroup;
  isSubmitting = false;
  errorMessage: string | null = null;

  // Estado para controlo do modo de Edição vs Criação
  isEditMode = false;
  departmentId: string | number | null = null;

  structureTypes: OrganicStructureType[] = [];
  isLoadingTypes = true;

  constructor(
    private fb: NonNullableFormBuilder,
    private organicStructureService: OrganicStructureService,
    private organicStructureTypesService: OrganicStructureTypesService,
    private router: Router,
    private route: ActivatedRoute, // Injetado para monitorizar os parâmetros da URL
    private apiUtils: ApiUtilsService,
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.loadStructureTypes();
    this.checkEditMode();
  }

  private initForm(): void {
    this.form = this.fb.group({
      id: [null],
      name: this.fb.control('', [Validators.required, Validators.minLength(2)]),
      fullName: this.fb.control('', [Validators.required]),
      description: this.fb.control(''),
      parentBranch: this.fb.control(''),
      companyId: ['', [Validators.required]],
      branchTypeId: this.fb.control({ value: '', disabled: true }, [
        Validators.required,
      ]),
      mainCode: ['', [Validators.required]],
      branchCode: ['', [Validators.required]],
      location: [''],
      createdAt: this.fb.control(new Date().toISOString()),
      updatedAt: this.fb.control(new Date().toISOString()),
      isMainBranch: this.fb.control(true),
    });
  }

  // Verifica se existe um ID presente na rota ativa
  private checkEditMode(): void {
    this.departmentId = this.route.snapshot.paramMap.get('id');

    if (this.departmentId) {
      this.isEditMode = true;
      this.isSubmitting = true; // Ativa o estado visual de carregamento inicial

      this.organicStructureService.getById(this.departmentId).subscribe({
        next: (department) => {
          if (department) {
            this.form.patchValue(department);
          }
          this.isSubmitting = false;
        },
        error: (err) => {
          console.error('Erro ao obter dados da estrutura orgânica:', err);
          this.errorMessage =
            'Não foi possível carregar os dados do registo para edição.';
          this.isSubmitting = false;
        },
      });
    }
  }

  loadStructureTypes(): void {
    this.isLoadingTypes = true;
    this.form.get('branchTypeId')?.disable();

    this.organicStructureTypesService.getAll().subscribe({
      next: (response: any) => {
        this.structureTypes = this.apiUtils.extractData(response);
        this.isLoadingTypes = false;
        this.form.get('branchTypeId')?.enable();
      },
      error: (err) => {
        console.error('Erro ao carregar tipos de estrutura orgânica:', err);
        this.structureTypes = [];
        this.isLoadingTypes = false;
        this.form.get('branchTypeId')?.enable();
      },
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = null;

    // Desvia a operação com base no estado do formulário (Edit vs Create)
    if (this.isEditMode && this.departmentId) {
      this.organicStructureService
        .update(this.departmentId, this.form.value)
        .subscribe({
          next: () => this.handleSuccess(),
          error: (err) => this.handleError(err),
        });
    } else {
      this.organicStructureService.create(this.form.value).subscribe({
        next: () => this.handleSuccess(),
        error: (err) => this.handleError(err),
      });
    }
  }

  private handleSuccess(): void {
    this.isSubmitting = false;
    this.router.navigate(['/hcm/configuracoes/estrutura-organica']);
  }

  private handleError(err: any): void {
    console.error('Erro ao salvar departamento:', err);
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
