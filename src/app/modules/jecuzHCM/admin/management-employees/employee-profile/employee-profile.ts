import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { switchMap, of, forkJoin } from 'rxjs';
import { A11yModule } from '@angular/cdk/a11y';
import {
  FormArray,
  FormGroup,
  FormsModule,
  NonNullableFormBuilder,
} from '@angular/forms';

// Serviços
import { PersonService } from '@core/services/person.service';
import { ContractService } from '@core/services/contract.service';
import { EmployeeService } from '@core/services/employee.service';
import { SnackbarService } from '@core/services/snackbar.service';
import { ExperienceService } from '@core/services/experience.service';
import { EmployeeBranchAssignmentService } from '@core/services/employee-branch-assignment.service';
import { PersonDocumentService } from '@core/services/person-document.service';
import { DocumentService } from '@core/services/document.service';

// Tipos e Utils
import {
  EmployeeContinueFormGroup,
  EmployeePayrollFormGroup,
  EmployeePersonalFormGroup,
  EmployeeWorkFormGroup,
} from '@core/features/employees/forms/employee-data.form';
import { EmployeeMapper } from '@core/mapper/employee.mapper';
import { ExperienceMapper } from '@core/mapper/experience.mapper';
import { ContractMapper } from '@core/mapper/contract.mapper';
import { PersonMapper } from '@core/mapper/person.mapper';
import { DocumentMapper } from '@core/mapper/document.mapper';

// DTOs
import { UpdateExperienceDto } from '@core/dto/experience/update-experience.dto';
import { UpdateContractDto } from '@core/dto/contract/update-contract.dto';
import { CreateExperienceDto } from '@core/dto/experience/create-experience.dto';

// Modelos (usados nas tipagens dos switchMap)
import { PersonModel } from '@core/models/person.model';
import { DocumentModel } from '@core/models/document.model';

// Subcomponentes
import { EmployeePersonalForm } from '../employee/employee-personal-form/employee-personal-form';
import { EmployeePayrollForm } from '../employee/employee-payroll-form/employee-payroll-form';
import { Remuneration } from './tabs/remuneration/remuneration';
import { Deductions } from './tabs/deductions/deductions';
import { CreatingUser } from './tabs/creating-user/creating-user';
import { EmployeeWorkForm } from '../employee/employee-work-form/employee-work-form';
import { EmployeeContinueForm } from '../employee/employee-continue-form/employee-continue-form';

@Component({
  standalone: true,
  selector: 'app-employee-profile',
  templateUrl: './employee-profile.html',
  styleUrls: ['./employee-profile.scss'],
  imports: [
    FormsModule,
    EmployeePersonalForm,
    EmployeePayrollForm,
    Remuneration,
    Deductions,
    EmployeeWorkForm,
    A11yModule,
    EmployeeContinueForm,
    CreatingUser,
  ],
})
export class EmployeeProfile implements OnInit {
  // IDs separados para cada entidade
  private personId!: number;
  private employeeId!: number;

  public employee: any;
  public payroll: any;
  public work: any;
  public experiences: any;
  public loading = true;
  public isSubmitting = false;
  public canEdit = true;
  public photoPreview: string | null = null;
  public initial = '';

  private originalPersonalData = '';
  public existingDocumentId: number | null | undefined;
  public hasExistingAssignment = false;
  public existingAssignmentId: number | null | undefined;
  private originalWorkData = '';
  private originalPayrollData = '';
  private originalExperienceData = '';
  public professionalExperience: FormArray;

  public personalForm: FormGroup<EmployeePersonalFormGroup>;
  public payrollForm: FormGroup<EmployeePayrollFormGroup>;
  public workForm: FormGroup<EmployeeWorkFormGroup>;
  public qualificationsForm: FormGroup<EmployeeContinueFormGroup>;

  constructor(
    private route: ActivatedRoute,
    private personService: PersonService,
    private personDocumentService: PersonDocumentService,
    private documentService: DocumentService,
    private contractService: ContractService,
    private employeeService: EmployeeService,
    private employeeBranchAssignmentService: EmployeeBranchAssignmentService,
    private fb: NonNullableFormBuilder,
    private snackBar: SnackbarService,
    private experienceService: ExperienceService,
  ) {
    this.personalForm = EmployeePersonalForm.buildForm(this.fb);
    this.workForm = EmployeeWorkForm.buildForm(this.fb);
    this.payrollForm = EmployeePayrollForm.buildForm(this.fb);
    this.qualificationsForm = EmployeeContinueForm.buildForm(this.fb);
    this.professionalExperience = this.fb.array([]);
  }

  ngOnInit(): void {
    this.route.data.subscribe(({ employeeData }) => {
      this.personId = Number(this.route.snapshot.paramMap.get('id'));

      // Dados da Pessoa
      if (employeeData.employee) {
        this.employee = employeeData.employee;
        const personalValues = PersonMapper.toPersonalForm(this.employee);
        this.personalForm.patchValue(personalValues);
        this.originalPersonalData = JSON.stringify(
          this.personalForm.getRawValue(),
        );
      }

      // Dados do Employee (Work)
      if (employeeData.work) {
        this.work = employeeData.work;
        this.employeeId = this.work.id;
        const workValues = EmployeeMapper.toWorkForm(this.work);
        this.workForm.patchValue(workValues);
        this.originalWorkData = JSON.stringify(this.workForm.getRawValue());

        if (this.work.assignment) {
          this.hasExistingAssignment = true;
          this.existingAssignmentId = this.work.assignment.id;
        }
      }

      // Dados das Experiências (usam personId)
      if (employeeData.experiences) {
        this.experiences = employeeData.experiences;
        const experienceArray = this.qualificationsForm.get(
          'professional_experience',
        ) as unknown as FormArray;

        const experiencesList = Array.isArray(this.experiences)
          ? this.experiences
          : [this.experiences];

        ExperienceMapper.patchExperienceForm(
          experiencesList,
          experienceArray,
          this.fb,
        );

        this.originalExperienceData = JSON.stringify(
          this.qualificationsForm.getRawValue(),
        );
      }

      // Dados do Contrato (Payroll)
      if (employeeData.payroll) {
        this.payroll = employeeData.payroll;
        const payrollValues = ContractMapper.toContractForm(this.payroll);
        this.payrollForm.patchValue(payrollValues);
        this.originalPayrollData = JSON.stringify(
          this.payrollForm.getRawValue(),
        );
      }

      this.loading = false;
    });
  }

  // =========================================================
  //  SALVAR DADOS PESSOAIS (usa personId)
  // =========================================================
  public onSaveChanges(): void {
    if (this.personalForm.invalid) {
      this.personalForm.markAllAsTouched();
      return;
    }

    const currentValues = this.personalForm.getRawValue();
    if (JSON.stringify(currentValues) === this.originalPersonalData) {
      this.snackBar.info('Nenhuma alteração detectada.');
      return;
    }

    this.loading = true;
    const personPayload = PersonMapper.toUpdateDto(
      currentValues,
      this.employee,
    );

    this.personService
      .update(this.personId, personPayload)
      .pipe(
        switchMap((updatedPerson: PersonModel) => {
          // updatedPerson é diretamente o PersonModel (HttpService normaliza)
          if (!currentValues.document_type) {
            return of(updatedPerson);
          }

          const docPayload = DocumentMapper.toUpdateDto(currentValues);

          if (this.existingDocumentId) {
            return this.documentService.update(
              this.existingDocumentId,
              docPayload,
            );
          }

          return this.documentService
            .create(DocumentMapper.toCreateDto(currentValues))
            .pipe(
              switchMap((savedDoc: DocumentModel) => {
                // savedDoc é diretamente o DocumentModel
                this.existingDocumentId = savedDoc.id;
                return this.personDocumentService.create({
                  personId: this.personId,
                  documentId: savedDoc.id ?? undefined,
                  obs: `Vínculo atualizado para ${updatedPerson.fullName}`,
                  companyId: 1,
                  uuid: crypto.randomUUID(),
                  createdAt: new Date().toISOString(),
                  updatedAt: new Date().toISOString(),
                  isDeleted: false,
                });
              }),
            );
        }),
      )
      .subscribe({
        next: () => {
          this.loading = false;
          this.originalPersonalData = JSON.stringify(currentValues);
          this.snackBar.success('Dados pessoais e documentos atualizados!');
        },
        error: (err) => {
          this.loading = false;
          this.snackBar.error('Erro ao atualizar: ' + err.message);
        },
      });
  }

  // =========================================================
  //  SALVAR CONTRATO (usa employeeId)
  // =========================================================
  public onSavePayroll(): void {
    if (!this.employeeId) {
      this.snackBar.error('ID do funcionário não disponível.');
      return;
    }

    if (this.payrollForm.invalid) {
      this.payrollForm.markAllAsTouched();
      return;
    }

    const currentValues = this.payrollForm.getRawValue();

    if (JSON.stringify(currentValues) === this.originalPayrollData) {
      this.snackBar.info('Nenhuma alteração na folha de pagamento.');
      return;
    }

    this.isSubmitting = true;

    const payload: UpdateContractDto = ContractMapper.toUpdateDto(
      currentValues,
      this.payroll,
    );

    this.contractService.update(this.employeeId, payload).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.originalPayrollData = JSON.stringify(currentValues);
        this.snackBar.success('Folha de pagamento atualizada com sucesso!');
      },
      error: (err) => {
        this.isSubmitting = false;
        this.snackBar.error('Erro ao atualizar folha: ' + err.message);
      },
    });
  }

  // =========================================================
  //  SALVAR DADOS DE TRABALHO (usa employeeId)
  // =========================================================
  public onSaveWork(): void {
    if (!this.employeeId) {
      this.snackBar.error('ID do funcionário não disponível.');
      return;
    }

    if (this.workForm.invalid) {
      this.workForm.markAllAsTouched();
      return;
    }

    const currentValues = this.workForm.getRawValue();
    if (JSON.stringify(currentValues) === this.originalWorkData) {
      this.snackBar.info(
        'Nenhuma alteração detectada nas informações de trabalho.',
      );
      return;
    }

    this.isSubmitting = true;

    const employeePayload = EmployeeMapper.toUpdateDto(
      currentValues,
      this.work,
    );
    const assignmentPayload = EmployeeMapper.toAssignmentUpdateDto(
      currentValues,
      this.employeeId,
    );

    this.employeeService
      .update(this.employeeId, employeePayload)
      .pipe(
        switchMap(() => {
          if (this.hasExistingAssignment && this.existingAssignmentId != null) {
            return this.employeeBranchAssignmentService.update(
              this.existingAssignmentId,
              assignmentPayload,
            );
          }
          return this.employeeBranchAssignmentService.create(assignmentPayload);
        }),
      )
      .subscribe({
        next: () => {
          this.isSubmitting = false;
          this.originalWorkData = JSON.stringify(currentValues);
          this.snackBar.success(
            'Informações de trabalho e vinculação atualizadas!',
          );
        },
        error: (err) => {
          this.isSubmitting = false;
          this.handleError(err);
        },
      });
  }

  // =========================================================
  //  SALVAR EXPERIÊNCIAS (usa personId)
  // =========================================================
  public onSaveQualifications(): void {
    if (this.qualificationsForm.invalid) {
      this.qualificationsForm.markAllAsTouched();
      this.snackBar.error(
        'Preencha todos os campos obrigatórios das experiências.',
      );
      return;
    }

    const currentValues = this.qualificationsForm.getRawValue();

    if (JSON.stringify(currentValues) === this.originalExperienceData) {
      this.snackBar.info('Nenhuma alteração nas experiências profissionais.');
      return;
    }

    const experiencesArray: any[] =
      (currentValues as any).professional_experience || [];

    if (experiencesArray.length === 0) {
      this.snackBar.info('Nenhuma experiência para salvar.');
      return;
    }

    this.isSubmitting = true;

    const requests = experiencesArray.map((item) => {
      const hasId = item.id && Number(item.id) > 0;

      if (hasId) {
        const payload: UpdateExperienceDto = ExperienceMapper.toUpdateDto(item);
        return this.experienceService.update(this.personId, payload);
      }

      const payload: CreateExperienceDto = ExperienceMapper.toCreateDto(
        item,
        this.personId,
      );
      return this.experienceService.create(payload);
    });

    forkJoin(requests).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.originalExperienceData = JSON.stringify(currentValues);
        this.snackBar.success('Experiências salvas com sucesso!');
      },
      error: (err) => {
        this.isSubmitting = false;
        console.error('Erro ao salvar experiências:', err);
        this.handleError(err);
      },
    });
  }

  // =========================================================
  //  HELPERS
  // =========================================================
  private handleError(err: any): void {
    console.error('Erro na operação:', err);

    const errorMessage =
      err?.error?.message || err.message || 'Ocorreu um erro desconhecido.';

    this.snackBar.error('Erro: ' + errorMessage);
    this.isSubmitting = false;
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) {
      return;
    }

    const file = input.files[0];
    const reader = new FileReader();

    reader.onload = () => {
      this.photoPreview = reader.result as string;
    };

    reader.readAsDataURL(file);
  }

  removePhoto(): void {
    this.photoPreview = null;
  }
}
