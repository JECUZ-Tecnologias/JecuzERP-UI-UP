import { Component, OnInit, DestroyRef, inject } from '@angular/core';

import { forkJoin, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { RouterLink, Router, ActivatedRoute } from '@angular/router';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { OrganicStructureTypesService } from '@core/services/organic-structure-types.service';
import { OrganicStructureType } from '@core/models/organic-structure-type.model';
import { OrganicStructureService } from '@core/services/organic-structure.service';
import { ApiUtilsService } from '@core/shared/utils/api-utils.service';
import { Department } from '@core/models';

@Component({
  selector: 'app-organic-structure-form',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './organic-structure-form.html',
  styleUrl: './organic-structure-form.scss',
})
export class OrganicStructureForm implements OnInit {
  private fb = inject(FormBuilder);
  private destroyRef = inject(DestroyRef);
  private router = inject(Router);
  private structureTypesService = inject(OrganicStructureTypesService);
  private organicStructureService = inject(OrganicStructureService);
  private route = inject(ActivatedRoute);
  private apiUtils = inject(ApiUtilsService);

  form!: FormGroup;
  isEditMode: boolean = false;
  isSubmitting: boolean = false;

  structureTypes: OrganicStructureType[] = [];
  allBranches: any[] = [];

  directions: any[] = [];
  departments: Department[] = [];
  sections: any[] = [];

  showDirectionSelect = false;
  showDepartmentSelect = false;
  showSectionSelect = false;

  ngOnInit(): void {
    this.initForm();
    this.watchFormChanges();
    this.loadInitialData();
  }

  private initForm(): void {
    this.form = this.fb.group({
      id: [null],
      name: ['', [Validators.required, Validators.minLength(2)]],
      fullName: ['', [Validators.required]],
      description: [''],
      companyId: ['1', [Validators.required]],
      branchTypeId: [null, [Validators.required]],
      mainCode: ['', [Validators.required]],
      parentBranch: [null],
      branchCode: ['', [Validators.required]],
      location: [''],
      isMainBranch: [false],
      createdAt: [new Date().toISOString()],
      updatedAt: [new Date().toISOString()],
      tempDirection: [null],
      tempDepartment: [null],
      tempSection: [null],
    });
  }

  private loadInitialData(): void {
    forkJoin({
      types: this.structureTypesService.getAll().pipe(
        map((response) => this.apiUtils.extractData(response)),
        catchError((err) => {
          console.error('Erro ao carregar tipos:', err);
          return of([]); // Retorna array vazio já que extractData retorna array
        }),
      ),
      branches: this.organicStructureService.getAll().pipe(
        map((response) => this.apiUtils.extractData(response)),
        catchError((err) => {
          console.error('Erro ao carregar estruturas:', err);
          return of([]); // Retorna array vazio já que extractData retorna array
        }),
      ),
    }).subscribe(({ types, branches }) => {
      this.structureTypes = types;
      this.allBranches = branches;

      // Filtra Direções pelo nível hierárquico 1
      this.directions = this.filterBranchesByLevel(1);

      const id = this.route.snapshot.params['id'];
      if (id) {
        this.isEditMode = true;
        this.loadForEdit(id);
      }
    });
  }

  private normalizeToArray(data: any): any[] {
    if (Array.isArray(data)) return data;
    if (data && Array.isArray(data.content)) return data.content;
    return [];
  }

  private watchFormChanges(): void {
    this.form
      .get('branchTypeId')
      ?.valueChanges.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((val) => this.handleTypeSelection(val));

    this.form
      .get('tempDirection')
      ?.valueChanges.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((id) => {
        if (id) {
          this.departments = this.allBranches.filter(
            (b) => b.parentBranch === Number(id),
          );
          this.updateParentBranch(id);
          this.form.get('tempDepartment')?.enable({ emitEvent: false });
        } else {
          this.departments = [];
        }
      });

    this.form
      .get('tempDepartment')
      ?.valueChanges.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((id) => {
        if (id) {
          this.sections = this.allBranches.filter(
            (b) => b.parentBranch === Number(id),
          );
          this.updateParentBranch(id);
          this.form.get('tempSection')?.enable({ emitEvent: false });
        } else {
          this.sections = [];
        }
      });

    this.form
      .get('tempSection')
      ?.valueChanges.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((id) => this.updateParentBranch(id));
  }

  private handleTypeSelection(typeId: any): void {
    if (!typeId) return;

    const level = this.getHierarchicalLevelById(typeId);

    // Reseta valores temporários e parentBranch
    this.form.patchValue(
      {
        tempDirection: null,
        tempDepartment: null,
        tempSection: null,
        parentBranch: null,
      },
      { emitEvent: false },
    );

    // Desabilita controles temporariamente
    this.form.get('tempDirection')?.disable({ emitEvent: false });
    this.form.get('tempDepartment')?.disable({ emitEvent: false });
    this.form.get('tempSection')?.disable({ emitEvent: false });

    // Define visibilidade conforme o nível numérico (1 a 4)
    this.showDirectionSelect = level >= 2; // Departamento, Secção, Núcleo/Unidade precisam de Direção
    this.showDepartmentSelect = level >= 3; // Secção, Núcleo/Unidade precisam de Departamento
    this.showSectionSelect = level >= 4; // Núcleo/Unidade precisa de Secção

    // Habilita os seletores visíveis
    if (this.showDirectionSelect) {
      this.form.get('tempDirection')?.enable({ emitEvent: false });
    }
    if (this.showDepartmentSelect) {
      this.form.get('tempDepartment')?.enable({ emitEvent: false });
    }
    if (this.showSectionSelect) {
      this.form.get('tempSection')?.enable({ emitEvent: false });
    }
  }

  private updateParentBranch(id: any): void {
    this.form.patchValue(
      { parentBranch: id ? Number(id) : null },
      { emitEvent: false },
    );
  }

  /**
   * Filtra estruturas da lista pelo nível hierárquico do seu tipo
   */
  private filterBranchesByLevel(level: number): any[] {
    return this.allBranches.filter((b) => {
      const typeLevel = this.getHierarchicalLevelById(b.branchTypeId);
      return typeLevel === level;
    });
  }

  /**
   * Procura o tipo pelo ID e devolve o nível hierárquico
   */
  private getHierarchicalLevelById(id: number | string): number {
    const found = this.structureTypes.find((t) => Number(t.id) === Number(id));
    return found ? ((found as any).hierarchicalLevel ?? 0) : 0;
  }

  private loadForEdit(id: string): void {
    this.organicStructureService.getById(id).subscribe((data) => {
      const patchData = {
        ...data,
        branchTypeId: Number(data.branchTypeId),
      };
      this.form.patchValue(patchData);
      this.handleTypeSelection(patchData.branchTypeId);

      if (data.parentBranch != null) {
        setTimeout(() => this.rebuildHierarchy(data.parentBranch), 200);
      }
    });
  }

  private rebuildHierarchy(parentBranchId: number | null | undefined): void {
    if (parentBranchId == null) return;

    const parent = this.allBranches.find(
      (b) => b.id === Number(parentBranchId),
    );
    if (!parent) return;

    const parentLevel = this.getHierarchicalLevelById(parent.branchTypeId);

    if (parentLevel === 1) {
      // Pai é uma Direção
      this.form.patchValue({ tempDirection: parent.id });
    } else if (parentLevel === 2) {
      // Pai é um Departamento
      const direction = this.allBranches.find(
        (b) => b.id === parent.parentBranch,
      );
      this.form.patchValue({
        tempDirection: direction?.id,
        tempDepartment: parent.id,
      });
    } else if (parentLevel === 3) {
      // Pai é uma Secção
      const department = this.allBranches.find(
        (b) => b.id === parent.parentBranch,
      );
      const direction = department
        ? this.allBranches.find((b) => b.id === department.parentBranch)
        : null;
      this.form.patchValue({
        tempDirection: direction?.id,
        tempDepartment: department?.id,
        tempSection: parent.id,
      });
    }
  }

  isInvalid(name: string): boolean {
    const control = this.form.get(name);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.isSubmitting = true;
    const payload = this.form.getRawValue();
    delete payload.tempDirection;
    delete payload.tempDepartment;
    delete payload.tempSection;

    const action$ = this.isEditMode
      ? this.organicStructureService.update(payload.id, payload)
      : this.organicStructureService.create(payload);

    action$.subscribe({
      next: () => {
        this.router.navigate(['/hcm/configuracoes/estrutura-organica']);
      },
      error: (err) => {
        console.error('Erro ao guardar:', err);
        this.isSubmitting = false;
      },
    });
  }
}
