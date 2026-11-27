import {
  Component,
  Input,
  OnInit,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { OrganicStructureService } from '@core/services/organic-structure.service';
import {
  Department,
  Enterprise,
  Position,
  Manager,
  WorkLocation,
  Employee,
  SalaryStructure,
  Grade,
  Level,
} from '@core/models';

@Component({
  selector: 'app-work-tab',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './work-tab.html',
  styleUrl: './work-tab.scss',
})
export class WorkTab implements OnInit, OnChanges {
  @Input({ required: true }) employee!: Employee;
  @Input() canEdit = false;

  public form!: FormGroup;
  public isEditing = false;

  // Listas de alimentação dos seletores com inicialização segura
  public departments: Department[] = [];
  public enterprises: Enterprise[] = [];
  public positions: Position[] = [];
  public managers: Manager[] = [];
  public workLocations: WorkLocation[] = [];
  public salaryStructures: SalaryStructure[] = [];
  public grades: Grade[] = [];
  public levels: Level[] = [];

  constructor(
    private fb: FormBuilder,
    private organicStructureService: OrganicStructureService,
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadDepartments();

    // Arrays limpos aguardando injeções futuras de serviços específicos
    this.positions = [];
    this.managers = [];
    this.workLocations = [];
    this.enterprises = [];
    this.salaryStructures = [];
    this.grades = [];
    this.levels = [];
  }

  ngOnChanges(changes: SimpleChanges): void {
    // Se o objeto employee mudar externamente, reinicializa o formulário com os novos dados
    if (changes['employee'] && !changes['employee'].firstChange) {
      this.initForm();
    }
  }

  private loadDepartments(): void {
    this.organicStructureService.getAll().subscribe({
      next: (data) => {
        // Garante defensivamente que o dado recebido é de facto um Array
        this.departments = Array.isArray(data) ? data : [];
      },
      error: (err) => {
        console.error('Erro ao buscar departamentos na WorkTab:', err);
        this.departments = [];
      },
    });
  }

  private initForm(): void {
    this.form = this.fb.group({
      enterprise_id: [this.employee?.enterprise_id ?? ''],
      salaryStructure_id: [this.employee?.salaryStructure_id ?? ''],
      department_id: [this.employee?.department_id ?? ''],
      position_id: [this.employee?.position_id ?? ''],
      position: [this.employee?.position ?? ''],
      manager_id: [this.employee?.manager_id ?? ''],
      grade_id: [this.employee?.grade_id ?? ''],
      level_id: [this.employee?.level_id ?? ''],
      jobTitle: [this.employee?.jobTitle ?? ''],
      address: [this.employee?.address ?? ''],
      workLocation_id: [this.employee?.workLocation_id ?? ''],
      mondayWorkLocation: [this.employee?.mondayWorkLocation ?? ''],
      tuesdayWorkLocation: [this.employee?.tuesdayWorkLocation ?? ''],
      wednesdayWorkLocation: [this.employee?.wednesdayWorkLocation ?? ''],
      thursdayWorkLocation: [this.employee?.thursdayWorkLocation ?? ''],
      fridayWorkLocation: [this.employee?.fridayWorkLocation ?? ''],
      saturdayWorkLocation: [this.employee?.saturdayWorkLocation ?? ''],
      sundayWorkLocation: [this.employee?.sundayWorkLocation ?? ''],
    });

    this.form.disable(); // Por padrão inicia travado em modo leitura
    this.isEditing = false;
  }

  /* ==========================================================================
     GETTERS REATIVOS COM VALIDAÇÃO DEFENSIVA (ANTI-QUEBRA)
     ========================================================================== */

  get selectedDepartmentName(): string {
    if (!this.departments || !Array.isArray(this.departments)) return '-';
    const id = this.form?.get('department_id')?.value;
    return this.departments.find((d) => d.id === id)?.name ?? '-';
  }

  get selectedPositionName(): string {
    if (!this.positions || !Array.isArray(this.positions)) return '-';
    const id = this.form?.get('position_id')?.value;
    return this.positions.find((p) => p.id === id)?.name ?? '-';
  }

  get selectedManagerName(): string {
    if (!this.managers || !Array.isArray(this.managers)) return '-';
    const id = this.form?.get('manager_id')?.value;
    return this.managers.find((m) => m.id === id)?.name ?? '-';
  }

  public getWorkLocationName(controlName: string): string {
    if (!this.workLocations || !Array.isArray(this.workLocations)) return '-';
    const id = this.form?.get(controlName)?.value;
    return this.workLocations.find((w) => w.id === id)?.name ?? '-';
  }

  get selectedEnterpriseName(): string {
    if (!this.enterprises || !Array.isArray(this.enterprises)) return '-';
    const id = this.form?.get('enterprise_id')?.value;
    return this.enterprises.find((e) => e.id === id)?.name ?? '-';
  }

  get selectedSalaryStructureName(): string {
    if (!this.salaryStructures || !Array.isArray(this.salaryStructures))
      return '-';
    const id = this.form?.get('salaryStructure_id')?.value;
    return this.salaryStructures.find((s) => s.id === id)?.type ?? '-';
  }

  get selectedGradeName(): string {
    if (!this.grades || !Array.isArray(this.grades)) return '-';
    const id = this.form?.get('grade_id')?.value;
    return this.grades.find((g) => g.id === id)?.description ?? '-';
  }

  get selectedLevelName(): string {
    if (!this.levels || !Array.isArray(this.levels)) return '-';
    const id = this.form?.get('level_id')?.value;
    return this.levels.find((l) => l.id === id)?.description ?? '-';
  }

  /* ==========================================================================
     AÇÕES DO FORMULÁRIO
     ========================================================================== */

  public edit(): void {
    if (!this.canEdit) return;
    this.isEditing = true;
    this.form.enable();
  }

  public cancel(): void {
    this.initForm();
  }

  public save(): void {
    if (this.form.invalid) return;

    // getRawValue garante a captura dos dados mesmo se houver campos desabilitados
    const updatedData = this.form.getRawValue();
    Object.assign(this.employee, updatedData);

    this.isEditing = false;
    this.form.disable();
  }
}
