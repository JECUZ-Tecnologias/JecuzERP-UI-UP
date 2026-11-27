import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormGroup,
  ReactiveFormsModule,
  Validators,
  NonNullableFormBuilder,
} from '@angular/forms';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { EmployeePayrollFormGroup } from '@core/features/employees/forms/employee-data.form';
import { ContractTypeService } from '@core/services/contract-type.service';
import { ContractTypeModel } from '@core/models/contract-type.model';
import { CategoryLevelModel } from '@core/models/category-level.model';
import { CategoryLevelService } from '@core/services/category-level.service';
import { ContractRenewalTypeService } from '@core/services/contract-renewal-type.service';
import { ApiUtilsService } from '@core/shared/utils/api-utils.service';
import { A11yModule } from '@angular/cdk/a11y';
import { ContractRenewalTypeModel } from '@core/models/contract-renewal-type.model';

@Component({
  selector: 'app-employee-payroll-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, A11yModule],
  templateUrl: './employee-payroll-form.html',
  styleUrls: ['./employee-payroll-form.scss'],
})
export class EmployeePayrollForm implements OnInit, OnDestroy {
  @Input({ required: true })
  form!: FormGroup<EmployeePayrollFormGroup>;

  isLoading = true;
  private destroy$ = new Subject<void>();

  contractTypeList: ContractTypeModel[] = [];
  categoryLevelsList: CategoryLevelModel[] = [];
  contractRenewalTypesList: ContractRenewalTypeModel[] = [];

  // Armazenamento local do Piso e Teto Salarial do escalão selecionado
  selectedMinSalary: number | null = null;
  selectedMaxSalary: number | null = null;

  constructor(
    private contractTypeService: ContractTypeService,
    private categoryLevelService: CategoryLevelService,
    private contractRenewalTypeService: ContractRenewalTypeService,
    private apiUtils: ApiUtilsService,
  ) {}

  vacationDaysList = [
    { id: 15, description: '15 dias' },
    { id: 20, description: '20 dias' },
    { id: 22, description: '22 dias' },
    { id: 30, description: '30 dias' },
  ];

  daysOfWorkList = [
    { id: 20, label: '20 dias' },
    { id: 21, label: '21 dias' },
    { id: 22, label: '22 dias' },
    { id: 23, label: '23 dias' },
    { id: 24, label: '24 dias' },
    { id: 25, label: '25 dias' },
    { id: 26, label: '26 dias' },
  ];

  ngOnInit(): void {
    this.loadContractTypes();
    this.loadCategoryLevels();
    this.trackCategoryChanges();
    this.trackSalaryCalculations();
    this.loadContractRenewalTypes();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Escuta alterações no Salário Base e calcula automaticamente o Diário e Hora (LGT)
   */
  private trackSalaryCalculations(): void {
    this.form
      .get('baseSalary')
      ?.valueChanges.pipe(takeUntil(this.destroy$))
      .subscribe((baseSalary) => {
        const dailyControl = this.form.get('daily_salary');
        const hourlyControl = this.form.get('hourly_salary');

        if (!baseSalary || baseSalary <= 0) {
          dailyControl?.setValue(null, { emitEvent: false });
          hourlyControl?.setValue(null, { emitEvent: false });
          return;
        }

        // 1. Salário Diário LGT Angola: Salário Base / 26 dias úteis médios
        const dailySalary = Number((baseSalary / 26).toFixed(2));

        // 2. Salário Hora LGT Angola: (Salário * 12) / (52 * 44h) -> Divisor Padrão de 190.67
        const hourlySalary = Number((baseSalary / 190.67).toFixed(2));

        dailyControl?.setValue(dailySalary, { emitEvent: false });
        hourlyControl?.setValue(hourlySalary, { emitEvent: false });
      });
  }

  /**
   * Escuta alterações na Categoria para capturar o Piso/Teto Salarial e injetar validações dinâmicas
   */
  private trackCategoryChanges(): void {
    this.form
      .get('categoryLevelId')
      ?.valueChanges.pipe(takeUntil(this.destroy$))
      .subscribe((categoryId) => {
        const salaryControl = this.form.get('baseSalary');
        if (!categoryId) {
          this.selectedMinSalary = null;
          this.selectedMaxSalary = null;
          return;
        }

        const selectedLevel = this.categoryLevelsList.find(
          (c) => c.id === Number(categoryId),
        );

        if (selectedLevel) {
          this.selectedMinSalary = selectedLevel.minSalary ?? 0;
          this.selectedMaxSalary = selectedLevel.maxSalary ?? 0;

          // Aplicação em runtime dos validadores de min e max baseados na grelha do banco de dados
          salaryControl?.setValidators([
            Validators.required,
            Validators.min(this.selectedMinSalary),
            Validators.max(this.selectedMaxSalary),
          ]);
        } else {
          this.selectedMinSalary = null;
          this.selectedMaxSalary = null;
          salaryControl?.setValidators([
            Validators.required,
            Validators.min(0.01),
          ]);
        }

        salaryControl?.updateValueAndValidity();
      });
  }

  loadCategoryLevels(): void {
    this.isLoading = true;
    this.categoryLevelService.getAll().subscribe({
      next: (response: any) => {
        // Usando apiUtils.extractData com tipagem
        this.categoryLevelsList =
          this.apiUtils.extractData<CategoryLevelModel>(response);
        this.isLoading = false;

        // Verifica se já existia um valor selecionado (Modo Edição) para disparar o gatilho visual
        const currentCategory = this.form.get('categoryLevelId')?.value;
        if (currentCategory) {
          this.form
            .get('categoryLevelId')
            ?.setValue(currentCategory, { emitEvent: true });
        }
      },
      error: (err) => {
        console.error('Erro ao carregar níveis de categorias:', err);
        this.categoryLevelsList = [];
        this.isLoading = false;
      },
    });
  }

  loadContractTypes(): void {
    this.contractTypeService.getAll().subscribe({
      next: (response: any) => {
        // Usando apiUtils.extractData com tipagem
        this.contractTypeList =
          this.apiUtils.extractData<ContractTypeModel>(response);
      },
      error: (err) => {
        console.error('Erro ao carregar tipos de contratos:', err);
        this.contractTypeList = [];
      },
    });
  }

  loadContractRenewalTypes(): void {
    this.contractRenewalTypeService.getAll().subscribe({
      next: (response: any) => {
        // Usando apiUtils.extractData com tipagem
        this.contractRenewalTypesList =
          this.apiUtils.extractData<ContractRenewalTypeModel>(response);
      },
      error: (err) => {
        console.error('Erro ao carregar tipos de renovação de contrato:', err);
        this.contractRenewalTypesList = [];
      },
    });
  }
  /** Método de fábrica estático para instanciar o subgrupo reativo da folha */
  static buildForm(
    fb: NonNullableFormBuilder,
  ): FormGroup<EmployeePayrollFormGroup> {
    return fb.group<EmployeePayrollFormGroup>({
      startDate: fb.control<string | null>(null, Validators.required),
      endDate: fb.control<string | null>(null),
      contractTypeId: fb.control<number | null>(null, Validators.required),
      categoryLevelId: fb.control<number | null>(null, Validators.required),
      vacationDays: fb.control<number | null>(null, Validators.required),
      daysOfWork: fb.control<number | null>(null, Validators.required),
      renewalTypeId: fb.control<number | null>(null, Validators.required),
      baseSalary: fb.control<number | null>(null, [
        Validators.required,
        Validators.min(0.01),
      ]),
      daily_salary: fb.control<number | null>(null),
      hourly_salary: fb.control<number | null>(null),
      calculate_social_security: fb.control<boolean>(false),
      calculate_irt: fb.control<boolean>(false),
      work_schedule: fb.control<string | null>('Padrão 44 horas/semana'),
    });
  }
  isInvalid(name: keyof EmployeePayrollFormGroup): boolean {
    const c = this.form.get(name as string);
    return !!(c && c.invalid && (c.dirty || c.touched));
  }
}
