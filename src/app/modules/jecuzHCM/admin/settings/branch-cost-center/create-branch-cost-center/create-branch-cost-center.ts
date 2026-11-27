import { Component, OnInit } from '@angular/core';

import {
  ReactiveFormsModule,
  Validators,
  FormBuilder,
  FormGroup,
  AbstractControl,
} from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { BranchCostCenterService } from '@core/services/branch-cost-center.service';
import { OrganicStructureService } from '@core/services/organic-structure.service';
import { Department } from '@core/models/department.model';

@Component({
  selector: 'app-create-branch-cost-center',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './create-branch-cost-center.html',
})
export class CreateBranchCostCenter implements OnInit {
  form!: FormGroup;
  isSubmitting = false;
  isEditMode = false;
  errorMessage: string | null = null;
  currentId: string | number | null = null;

  structure: Department[] = [];
  isLoading = true;

  statusList = [
    { value: true, label: 'Ativo' },
    { value: false, label: 'Inativo' },
  ];

  constructor(
    private fb: FormBuilder,
    private service: BranchCostCenterService,
    private organicStructureService: OrganicStructureService,
    private router: Router,
    private route: ActivatedRoute,
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.loadBranches();
    this.checkEditMode();
  }

  // =========================================================
  //  FORMULÁRIO
  // =========================================================

  private initForm(): void {
    this.form = this.fb.group({
      id: [null],
      costCenterCode: ['', [Validators.required]],
      branchId: [null, [Validators.required]],
      active: [null, [this.booleanRequiredValidator()]],
      name: ['', [Validators.required]],
      fullName: ['', [Validators.required]],
      accountingRelatedCcb: ['', [Validators.required]],
      description: ['', [Validators.required]],
      companyId: ['1'],
      createdAt: [new Date().toISOString()],
      updatedAt: [new Date().toISOString()],
    });
  }

  private booleanRequiredValidator() {
    return (control: AbstractControl) => {
      return control.value === null ? { required: true } : null;
    };
  }

  // =========================================================
  //  CARREGAMENTO
  // =========================================================

  loadBranches(): void {
    this.organicStructureService.getAll().subscribe({
      next: (response: Department[]) => {
        // O serviço já devolve a lista normalizada (sem { data, content })
        this.structure = response ?? [];
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erro ao carregar filiais:', err);
        this.isLoading = false;
      },
    });
  }

  private checkEditMode(): void {
    this.currentId = this.route.snapshot.paramMap.get('id');

    if (this.currentId) {
      this.isEditMode = true;
      this.isSubmitting = true;

      this.service.getById(this.currentId).subscribe({
        next: (data) => {
          if (data) {
            // Mapeamento explícito: apenas os campos que existem no form
            this.form.patchValue({
              id: data.id,
              costCenterCode: data.costCenterCode,
              branchId: data.branchId,
              active: data.active,
              name: data.name,
              fullName: data.fullName,
              accountingRelatedCcb: data.accountingRelatedCcb,
              description: data.description,
              companyId: data.companyId,
              createdAt: data.createdAt,
              updatedAt: data.updatedAt,
            });
          }
          this.isSubmitting = false;
        },
        error: (err) => {
          console.error('Erro ao carregar dados:', err);
          this.errorMessage = 'Não foi possível carregar os dados para edição.';
          this.isSubmitting = false;
        },
      });
    }
  }

  // =========================================================
  //  SUBMIT
  // =========================================================

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = null;

    const action$ = this.isEditMode
      ? this.service.update(this.currentId!, this.form.value)
      : this.service.create(this.form.value);

    action$.subscribe({
      next: () => this.handleSuccess(),
      error: (err) => this.handleError(err),
    });
  }

  private handleSuccess(): void {
    this.isSubmitting = false;
    this.router.navigate(['/hcm/configuracoes/centros-custo']);
  }

  private handleError(err: any): void {
    console.error('Erro ao salvar:', err);
    this.errorMessage =
      err.error?.message || 'Ocorreu um erro ao processar a operação.';
    this.isSubmitting = false;
  }

  // =========================================================
  //  HELPERS
  // =========================================================

  isInvalid(controlName: string): boolean {
    const control = this.form.get(controlName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }
}
