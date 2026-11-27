import { Component, DestroyRef, inject, Input, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import {
  FormGroup,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { EmployeeWorkFormGroup } from '@core/features/employees/forms/employee-data.form';
import { Department } from '@core/models';
import { CategoryLevelModel } from '@core/models/category-level.model';
import { EmployeeTypeModel } from '@core/models/employee-type.model';
import { JobModel } from '@core/models/job.model';
import { StatusModel } from '@core/models/status.model';
import { CategoryLevelService } from '@core/services/category-level.service';
import { EmployeeTypeService } from '@core/services/employee-type.service';
import { JobService } from '@core/services/job.service';
import { OrganicStructureService } from '@core/services/organic-structure.service';
import { StatusService } from '@core/services/status.service';
import { ApiUtilsService } from '@core/shared/utils/api-utils.service';

interface WorkDropdownItem {
  id: number | string;
  name: string;
}

@Component({
  selector: 'app-employee-work-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './employee-work-form.html',
  styleUrls: ['./employee-work-form.scss'],
})
export class EmployeeWorkForm implements OnInit {
  @Input({ required: true }) form!: FormGroup<EmployeeWorkFormGroup>;
  private destroyRef = inject(DestroyRef);

  isLoading: boolean = true;
  private allStructures: Department[] = [];

  directionsList: Department[] = [];
  departmentsList: Department[] = [];
  sectionsList: Department[] = [];
  coreList: Department[] = [];
  employeeTypesList: EmployeeTypeModel[] = [];
  categoryLevelsList: CategoryLevelModel[] = [];
  jobList: JobModel[] = [];
  statusList: StatusModel[] = [];

  bankList: WorkDropdownItem[] = [
    { id: '1', name: 'Banco BAI' },
    { id: '2', name: 'Banco BFA' },
    { id: '3', name: 'Banco BCA' },
    { id: '4', name: 'Banco BDA' },
  ];

  constructor(
    private organicStructureService: OrganicStructureService,
    private jobService: JobService,
    private employeeTypeService: EmployeeTypeService,
    private categoryLevelService: CategoryLevelService,
    private statusService: StatusService,
    private apiUtils: ApiUtilsService,
  ) {}

  static buildForm(
    fb: NonNullableFormBuilder,
  ): FormGroup<EmployeeWorkFormGroup> {
    return fb.group<EmployeeWorkFormGroup>({
      employeeTypeId: fb.control<number | null>(null, Validators.required),
      branchId: fb.control<number | null>(null, Validators.required),
      nif: fb.control<string>('', [Validators.required]),
      bankId: fb.control<string>('', [Validators.required]),
      iban: fb.control<string>('', [Validators.required]),
      admissionDate: fb.control<string>('', [Validators.required]),
      terminationDate: fb.control<string>(''),

      jobRoleId: fb.control<number | null>(null, Validators.required),
      categoryLevelId: fb.control<number | null>(null, Validators.required),
      statusId: fb.control<number | null>(null, Validators.required),

      direction_id: fb.control<number | null>(null, Validators.required),
      department_id: fb.control<number | null>(null),
      section_id: fb.control<number | null>(null),
      core_id: fb.control<number | null>(null),
      manager: fb.control<boolean>(false, Validators.required),
    });
  }

  ngOnInit(): void {
    this.loadInitialData();
    this.setupHierarchyListeners();
  }

  private loadInitialData(): void {
    this.isLoading = true;

    forkJoin({
      jobs: this.jobService.getAll().pipe(
        catchError((err) => {
          console.error('Erro ao carregar cargos:', err);
          return of([]);
        }),
      ),
      employeeTypes: this.employeeTypeService.getAll().pipe(
        catchError((err) => {
          console.error('Erro ao carregar tipos de funcionário:', err);
          return of([]);
        }),
      ),
      categoryLevels: this.categoryLevelService.getAll().pipe(
        catchError((err) => {
          console.error('Erro ao carregar níveis de categoria:', err);
          return of([]);
        }),
      ),
      statuses: this.statusService.getAll().pipe(
        catchError((err) => {
          console.error('Erro ao carregar status:', err);
          return of([]);
        }),
      ),
      structures: this.organicStructureService.getAll().pipe(
        catchError((err) => {
          console.error('Erro ao carregar estruturas orgânicas:', err);
          return of([]);
        }),
      ),
    }).subscribe({
      next: (results) => {
        // Usando this.apiUtils.extractData
        this.jobList = this.apiUtils.extractData(results.jobs);
        this.employeeTypesList = this.apiUtils.extractData(
          results.employeeTypes,
        );
        this.categoryLevelsList = this.apiUtils.extractData(
          results.categoryLevels,
        );
        this.statusList = this.apiUtils.extractData(results.statuses);
        this.allStructures = this.apiUtils.extractData(results.structures);

        // Filtra direções (estruturas sem parent)
        this.directionsList = this.allStructures.filter((s) => !s.parentBranch);

        this.isLoading = false;

        // Log para debug
        console.log('Dados carregados com sucesso:', {
          jobs: this.jobList.length,
          employeeTypes: this.employeeTypesList.length,
          categoryLevels: this.categoryLevelsList.length,
          statuses: this.statusList.length,
          structures: this.allStructures.length,
          directions: this.directionsList.length,
        });
      },
      error: (error) => {
        console.error('Erro fatal ao carregar dados iniciais:', error);
        this.resetData();
        this.isLoading = false;
      },
    });
  }

  // Método auxiliar para resetar dados
  private resetData(): void {
    this.jobList = [];
    this.employeeTypesList = [];
    this.categoryLevelsList = [];
    this.statusList = [];
    this.allStructures = [];
    this.directionsList = [];
  }

  private setupHierarchyListeners(): void {
    // 1. Desabilita os campos dependentes inicialmente
    this.form.get('department_id')?.disable();
    this.form.get('section_id')?.disable();
    this.form.get('core_id')?.disable();

    const updateBranchId = (id: number | null) => {
      this.form.patchValue({ branchId: id }, { emitEvent: false });
    };

    // 2. Direção altera -> Atualiza Departamentos
    this.form
      .get('direction_id')
      ?.valueChanges.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((dirId) => {
        this.departmentsList = this.allStructures.filter(
          (s) => s.parentBranch == dirId,
        );

        // Habilita Dept se Direção for selecionada, caso contrário desabilita a cascata
        dirId
          ? this.form.get('department_id')?.enable()
          : this.form.get('department_id')?.disable();

        this.form.patchValue(
          { department_id: null, section_id: null, core_id: null },
          { emitEvent: false },
        );
        updateBranchId(dirId);
      });

    // 3. Departamento altera -> Atualiza Secções
    this.form
      .get('department_id')
      ?.valueChanges.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((deptId) => {
        this.sectionsList = this.allStructures.filter(
          (s) => s.parentBranch == deptId,
        );

        deptId
          ? this.form.get('section_id')?.enable()
          : this.form.get('section_id')?.disable();

        this.form.patchValue(
          { section_id: null, core_id: null },
          { emitEvent: false },
        );
        updateBranchId(deptId);
      });

    // 4. Secção altera -> Atualiza Núcleos
    this.form
      .get('section_id')
      ?.valueChanges.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((secId) => {
        this.coreList = this.allStructures.filter(
          (s) => s.parentBranch == secId,
        );

        secId
          ? this.form.get('core_id')?.enable()
          : this.form.get('core_id')?.disable();

        this.form.patchValue({ core_id: null }, { emitEvent: false });
        updateBranchId(secId);
      });

    // 5. Núcleo altera -> Apenas atualiza o BranchID final
    this.form
      .get('core_id')
      ?.valueChanges.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((coreId) => updateBranchId(coreId));
  }

  isInvalid(name: string): boolean {
    const control = this.form.get(name);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }
}
