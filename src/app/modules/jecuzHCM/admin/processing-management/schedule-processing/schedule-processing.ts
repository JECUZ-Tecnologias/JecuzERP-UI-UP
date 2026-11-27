import { Component, AfterViewInit, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { EmployeeService } from '@core/services/employee.service';
import { BranchCostCenterService } from '@core/services/branch-cost-center.service';
import { PayrollService } from '@core/services/payroll.service';
import { StatusService } from '@core/services/status.service';
import { ScheduleProcessingTable } from './schedule-processing-table/schedule-processing-table';
import { IndividualProcessingTable } from './individual-processing-table/individual-processing-table';
import { AoaCurrencyPipe } from '@core/shared/pipes/aoa-currency.pipe';
import { BranchCostCenterModel } from '@core/models/branch-cost-center.model';
import { PersonModel } from '@core/models/person.model';
import { StatusModel } from '@core/models/status.model';

declare var $: any;

interface OrganizationalRow {
  organizationalUnit: string;
  costCenter: string;
  accountingAccount: string;
  value: number;
}

interface IndividualProcessingRow {
  employeeName: string;
  organizationalUnit: string;
  costCenter: string;
  accountingAccount: string;
  value: number;
}

@Component({
  selector: 'app-schedule-processing',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ScheduleProcessingTable,
    IndividualProcessingTable,
    AoaCurrencyPipe,
  ],
  templateUrl: './schedule-processing.html',
  styleUrls: ['./schedule-processing.scss'],
})
export class ScheduleProcessing implements OnInit {
  form!: FormGroup;
  rows: OrganizationalRow[] = [];
  individualRows: IndividualProcessingRow[] = [];

  costCenters: BranchCostCenterModel[] = [];
  employees: PersonModel[] = [];
  statuses: StatusModel[] = [];

  isLoading = true;
  isSubmitting = false;
  errorMessage: string | null = null;
  formSubmitted = false;

  readonly organizationalUnits: string[] = ['TI', 'Vendas', 'RH', 'Financeiro'];

  readonly yearOptions: number[] = [2023, 2024, 2025, 2026];
  readonly monthOptions: { [key: number]: string } = {
    1: 'Janeiro',
    2: 'Fevereiro',
    3: 'Março',
    4: 'Abril',
    5: 'Maio',
    6: 'Junho',
    7: 'Julho',
    8: 'Agosto',
    9: 'Setembro',
    10: 'Outubro',
    11: 'Novembro',
    12: 'Dezembro',
  };

  readonly accountingAccounts: { [key: string]: string } = {
    'Cost Center A': 'AOA-BANK-001',
    'Cost Center B': 'AOA-BANK-002',
    'Cost Center C': 'AOA-BANK-003',
    'Cost Center D': 'AOA-BANK-004',
  };

  readonly unitCostCenterMap: { [key: string]: string } = {
    TI: 'Cost Center A',
    Vendas: 'Cost Center B',
    RH: 'Cost Center C',
    Financeiro: 'Cost Center D',
  };

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private branchCostCenterService: BranchCostCenterService,
    private payrollService: PayrollService,
    private statusService: StatusService,
    private router: Router,
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.loadCostCenters();
    this.setupProcessingTypeListener();
    this.setupBatchFormListener();
    this.setupToggleListeners();
    this.setCurrentUserId();
    this.loadStatuses();
  }

  private getUserId(): string {
    const userId = localStorage.getItem('user_id');
    return userId || '';
  }

  private setCurrentUserId(): void {
    const userId = this.getUserId();

    if (userId) {
      // Ativar temporariamente o campo para definir o valor
      this.form.get('processedByUserId')?.enable({ emitEvent: false });
      this.form.patchValue({
        processedByUserId: userId,
      });
      // Desativar novamente
      this.form.get('processedByUserId')?.disable({ emitEvent: false });

      console.log('ID do utilizador definido:', userId);
    } else {
      console.warn('ID do utilizador não encontrado');
    }
  }

  private initForm(): void {
    this.form = this.fb.group({
      year: ['', Validators.required],
      month: ['', Validators.required],
      startProcessingDate: ['', Validators.required],
      endProcessingDate: ['', Validators.required],
      processedByUserId: [{ value: '', disabled: true }],
      createdAt: [new Date().toISOString()],
      updatedAt: [new Date().toISOString()],
      companyId: ['1'],

      processingType: ['', Validators.required],
      searchEmployee: [{ value: '', disabled: true }],
      costCenter: [{ value: '', disabled: false }],
      organizationalUnit: [{ value: '', disabled: false }],
      allUnitsToggle: [{ value: false, disabled: false }],
      allCostToggle: [{ value: false, disabled: false }],

      // Campos adicionais para valores
      inss: [{ value: 2015555.55, disabled: true }],
      irt: [{ value: 1500000.0, disabled: true }],
      absences: [{ value: 50000.0, disabled: true }],
      globalValue: [{ value: 3565555.55, disabled: true }],
      value: [0],
    });
  }

  loadCostCenters(): void {
    this.branchCostCenterService.getAll().subscribe({
      next: (response: any) => {
        this.costCenters = Array.isArray(response)
          ? response
          : response?.data || response?.content || [];
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erro ao carregar centros de custo:', err);
        this.isLoading = false;
      },
    });
  }

  getStatusByCode(code: string): StatusModel | undefined {
    return this.statuses.find((t) => t.code === code);
  }

  loadStatuses(): void {
    this.statusService.getAll().subscribe({
      next: (res: any) => {
        this.statuses = Array.isArray(res)
          ? res
          : res?.data || res?.content || [];

        const presentType = this.getStatusByCode('PENDING');
        if (!presentType) {
          console.warn('Tipo de presença "PENDING" não encontrado!');
        }
      },
      error: () => {
        console.error('Erro ao carregar tipos de presença.');
      },
    });
  }

  private setupProcessingTypeListener(): void {
    this.form.get('processingType')?.valueChanges.subscribe((type) => {
      // Resetar formulário submitted quando mudar o tipo
      this.formSubmitted = false;
      this.errorMessage = null;

      // Limpar rows
      this.rows = [];
      this.individualRows = [];

      if (type === 'individual') {
        this.form.get('searchEmployee')?.enable();
        this.form.get('organizationalUnit')?.disable();
        this.form.get('costCenter')?.disable();
        this.form.get('allUnitsToggle')?.disable();
        this.form.get('allCostToggle')?.disable();

        // Remover validação de campos que não são usados
        this.form.get('organizationalUnit')?.clearValidators();
        this.form.get('costCenter')?.clearValidators();
        this.form.get('organizationalUnit')?.updateValueAndValidity();
        this.form.get('costCenter')?.updateValueAndValidity();

        setTimeout(() => this.initSelect2(), 0);
      } else {
        this.form.get('searchEmployee')?.disable();
        this.form.get('organizationalUnit')?.enable();
        this.form.get('costCenter')?.enable();
        this.form.get('allUnitsToggle')?.enable();
        this.form.get('allCostToggle')?.enable();

        // Adicionar validação para campos que são usados
        this.form.get('organizationalUnit')?.setValidators(Validators.required);
        this.form.get('costCenter')?.setValidators(Validators.required);
        this.form.get('organizationalUnit')?.updateValueAndValidity();
        this.form.get('costCenter')?.updateValueAndValidity();

        $('#searchEmployeeSelect').select2('destroy');
      }
    });
  }

  private setupBatchFormListener(): void {
    this.form.valueChanges.subscribe((val) => {
      if (this.form.get('processingType')?.value !== 'batch') return;

      if (val.allUnitsToggle) {
        this.rows = this.organizationalUnits.map((unit) => {
          const center = this.unitCostCenterMap[unit];
          return {
            organizationalUnit: unit,
            costCenter: center,
            accountingAccount: this.accountingAccounts[center] || '',
            value: val.value || 0,
          };
        });
      } else if (val.organizationalUnit) {
        const center = this.unitCostCenterMap[val.organizationalUnit];
        const account = this.accountingAccounts[center] || '';
        this.rows = [
          {
            organizationalUnit: val.organizationalUnit,
            costCenter: center,
            accountingAccount: account,
            value: val.value || 0,
          },
        ];
      } else {
        this.rows = [];
      }
    });
  }

  private setupToggleListeners(): void {
    this.form.get('allUnitsToggle')?.valueChanges.subscribe((isAll) => {
      if (isAll) {
        this.form.get('organizationalUnit')?.disable({ emitEvent: false });
        this.form.get('organizationalUnit')?.reset();
        this.form.get('organizationalUnit')?.clearValidators();
        this.form.get('organizationalUnit')?.updateValueAndValidity();
      } else {
        this.form.get('organizationalUnit')?.enable({ emitEvent: false });
        this.form.get('organizationalUnit')?.setValidators(Validators.required);
        this.form.get('organizationalUnit')?.updateValueAndValidity();
      }
    });
  }

  initSelect2(): void {
    const element = $('#searchEmployeeSelect');
    if (!element.length) return;

    // Destruir instância anterior se existir
    if (element.hasClass('select2-hidden-accessible')) {
      element.select2('destroy');
    }

    element
      .select2({
        placeholder: 'Digite nome ou código...',
        allowClear: true,
        width: '100%',
        minimumInputLength: 1,
        ajax: {
          transport: (params: any, success: any, failure: any) => {
            this.employeeService.getAll().subscribe({
              next: (data) => {
                const term = params.data.term?.toLowerCase() || '';
                const filtered = data.filter(
                  (emp: any) =>
                    emp.full_name.toLowerCase().includes(term) ||
                    emp.code.toLowerCase().includes(term),
                );
                success({ results: filtered });
              },
              error: (err) => failure(err),
            });
          },
          delay: 250,
          processResults: (data: any) => ({
            results: data.map((emp: any) => ({
              id: emp.code,
              text: emp.full_name,
              organizationalUnit: emp.organizationalUnit,
            })),
          }),
        },
      })
      .on('select2:select', (e: any) => {
        const data = e.params.data;
        this.form.get('searchEmployee')?.setValue(data.id);
        const unit = data.organizationalUnit;
        const center = this.unitCostCenterMap[unit];
        this.individualRows = [
          {
            employeeName: data.text,
            organizationalUnit: unit,
            costCenter: center,
            accountingAccount: this.accountingAccounts[center],
            value: this.form.get('value')?.value || 0,
          },
        ];
      });
  }

  onSubmit(): void {
    this.formSubmitted = true;
    this.errorMessage = null;

    // Log para debug
    console.log('Formulário submetido');
    console.log('Form válido?', this.form.valid);
    console.log('Form errors:', this.form.errors);
    console.log('Form values:', this.form.value);

    // Verificar cada campo
    Object.keys(this.form.controls).forEach((key) => {
      const control = this.form.get(key);
      console.log(`${key}:`, {
        value: control?.value,
        valid: control?.valid,
        errors: control?.errors,
        disabled: control?.disabled,
      });
    });

    if (this.form.invalid) {
      this.form.markAllAsTouched();

      // Mostrar erro específico para o utilizador
      const firstError = this.getFirstError();
      if (firstError) {
        this.errorMessage = `Por favor, preencha o campo: ${firstError}`;
      } else {
        this.errorMessage = 'Por favor, preencha todos os campos obrigatórios.';
      }

      // Scroll para o primeiro campo com erro
      this.scrollToFirstError();
      return;
    }

    this.isSubmitting = true;

    if (!this.statuses || this.statuses.length === 0) {
      this.errorMessage =
        'Carregando tipos de presença. Tente novamente em instantes.';
      return;
    }

    const statuses = this.getStatusByCode('PENDING');
    if (!statuses) {
      this.errorMessage = 'Tipo de presença "PENDING" não encontrado!';
      return;
    }

    const form = this.form.getRawValue();

    const payload = {
      year: form.year,
      month: form.month,
      startProcessingDate: new Date(form.startProcessingDate).toISOString(),
      endProcessingDate: new Date(form.endProcessingDate).toISOString(),
      processedByUserId: form.processedByUserId,
      companyId: form.companyId,
      createdAt: form.createdAt,
      updatedAt: form.updatedAt,
      processingType: form.processingType,
      statusId: statuses.id,
      ...(form.processingType === 'individual' && {
        searchEmployee: form.searchEmployee,
      }),
      ...(form.processingType === 'batch' && {
        organizationalUnit: form.organizationalUnit,
        costCenter: form.costCenter,
        rows: this.rows,
      }),
    };

    console.log('Payload a enviar:', payload);

    this.payrollService.payroll(payload).subscribe({
      next: () => this.handleSuccess(),
      error: (err) => this.handleError(err),
    });
  }

  private getFirstError(): string | null {
    const controls = this.form.controls;
    for (const name in controls) {
      if (controls[name].invalid) {
        const control = controls[name];
        if (control.errors) {
          if (control.errors['required']) {
            return this.getFieldLabel(name);
          }
          if (control.errors['minlength']) {
            return `${this.getFieldLabel(name)} (mínimo ${control.errors['minlength'].requiredLength} caracteres)`;
          }
          if (control.errors['maxlength']) {
            return `${this.getFieldLabel(name)} (máximo ${control.errors['maxlength'].requiredLength} caracteres)`;
          }
          if (control.errors['pattern']) {
            return `${this.getFieldLabel(name)} (formato inválido)`;
          }
          return this.getFieldLabel(name);
        }
      }
    }
    return null;
  }

  private getFieldLabel(fieldName: string): string {
    const labels: { [key: string]: string } = {
      year: 'Ano',
      month: 'Mês',
      startProcessingDate: 'Data de Início',
      endProcessingDate: 'Data de Fim',
      processedByUserId: 'Utilizador',
      processingType: 'Tipo de Processamento',
      searchEmployee: 'Colaborador',
      organizationalUnit: 'Unidade Orgânica',
      costCenter: 'Centro de Custo',
    };
    return labels[fieldName] || fieldName;
  }

  private scrollToFirstError(): void {
    const firstInvalid = document.querySelector('.ng-invalid');
    if (firstInvalid) {
      firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
      (firstInvalid as HTMLElement).focus();
    }
  }

  private handleSuccess(): void {
    this.isSubmitting = false;
    this.errorMessage = null;
    this.router.navigate(['/hcm/processamento']);
  }

  private handleError(err: any): void {
    console.error('Erro ao processar folha:', err);

    this.errorMessage =
      err.error?.message ?? 'Ocorreu um erro ao processar a operação.';

    this.isSubmitting = false;
  }
}
