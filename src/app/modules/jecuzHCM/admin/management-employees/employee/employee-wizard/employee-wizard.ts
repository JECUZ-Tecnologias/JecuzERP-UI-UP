import { Component, OnInit } from '@angular/core';
import {
  FormGroup,
  NonNullableFormBuilder,
  ReactiveFormsModule,
} from '@angular/forms';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { switchMap, map } from 'rxjs/operators';

import { EmployeeContinueForm } from '../employee-continue-form/employee-continue-form';
import { EmployeePayrollForm } from '../employee-payroll-form/employee-payroll-form';
import { EmployeePersonalForm } from '../employee-personal-form/employee-personal-form';
import { EmployeeWorkForm } from '../employee-work-form/employee-work-form';

import { PersonDocumentService } from '@core/services/person-document.service';
import { DocumentService } from '@core/services/document.service';
import { ContractService } from '@core/services/contract.service';
import { PersonService } from '@core/services/person.service';
import { ExperienceService } from '@core/services/experience.service';
import { EmployeeService } from '@core/services/employee.service';
import { EmployeeBranchAssignmentService } from '@core/services/employee-branch-assignment.service';

import { EmployeeDataForm } from '@core/features/employees/forms/employee-data.form';

import { DocumentModel } from '@core/models/document.model';
import { PersonModel } from '@core/models/person.model';
import { EmployeeModel } from '@core/models/employee.model';
import { ExperienceModel } from '@core/models/experience.model';

import { PersonMapper } from '@core/mapper/person.mapper';
import { DocumentMapper } from '@core/mapper/document.mapper';
import { EmployeeMapper } from '@core/mapper/employee.mapper';
import { ExperienceMapper } from '@core/mapper/experience.mapper';
import { ContractMapper } from '@core/mapper/contract.mapper';

@Component({
  selector: 'app-employee-wizard',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    EmployeePersonalForm,
    EmployeeWorkForm,
    EmployeeContinueForm,
    EmployeePayrollForm,
  ],
  templateUrl: './employee-wizard.html',
  styleUrls: ['./employee-wizard.scss'],
})
export class EmployeeWizard implements OnInit {
  form!: FormGroup<EmployeeDataForm>;
  currentStep = 0;
  isLinear = false;
  isSubmitting = false;
  showSuccessModal = false;

  // Estados locais para reter os IDs e dados gerados
  private savedPersonId: number | null = null;
  private savedPersonReference: PersonModel | null = null;
  private savedEmployeeId: number | null = null;
  private savedEmployeeReference: EmployeeModel | null = null;

  // Controle de etapas concluídas
  private stepCompleted: boolean[] = [false, false, false, false];

  constructor(
    private fb: NonNullableFormBuilder,
    private documentService: DocumentService,
    private personService: PersonService,
    private personDocumentService: PersonDocumentService,
    private employeeService: EmployeeService,
    private employeeBranchAssignmentService: EmployeeBranchAssignmentService,
    private experienceService: ExperienceService,
    private contractService: ContractService,
    private router: Router,
  ) {
    this.form = this.fb.group<EmployeeDataForm>({
      personal: EmployeePersonalForm.buildForm(this.fb),
      work: EmployeeWorkForm.buildForm(this.fb),
      continue: EmployeeContinueForm.buildForm(this.fb),
      payroll: EmployeePayrollForm.buildForm(this.fb),
    });
  }

  ngOnInit(): void {
    this.currentStep = 0;
  }

  // =========================================================
  //  GETTERS DOS SUB-FORMS
  // =========================================================

  get personalForm(): FormGroup {
    return this.form.get('personal') as FormGroup;
  }

  get workForm(): FormGroup {
    return this.form.get('work') as FormGroup;
  }

  get continueForm(): FormGroup {
    return this.form.get('continue') as FormGroup;
  }

  get payrollForm(): FormGroup {
    return this.form.get('payroll') as FormGroup;
  }

  // =========================================================
  //  NAVEGAÇÃO ENTRE PASSOS
  // =========================================================

  isStepValid(stepIndex: number): boolean {
    const steps = [
      this.personalForm,
      this.workForm,
      this.continueForm,
      this.payrollForm,
    ];
    return steps[stepIndex] ? steps[stepIndex].valid : false;
  }

  setStep(index: number): void {
    if (index < this.currentStep) {
      this.currentStep = index;
    } else if (index > this.currentStep) {
      console.log('Use o botão "Avançar" para prosseguir');
    }
  }

  prevStep(): void {
    if (this.currentStep > 0) {
      const currentForm = this.getCurrentForm();
      if (
        currentForm &&
        currentForm.dirty &&
        this.stepCompleted[this.currentStep]
      ) {
        console.log(
          `Etapa ${this.currentStep} foi modificada. Permitindo re-submissão.`,
        );
        this.stepCompleted[this.currentStep] = false;
      }
      this.currentStep--;
    }
  }

  private getCurrentForm(): FormGroup | null {
    const forms = [
      this.personalForm,
      this.workForm,
      this.continueForm,
      this.payrollForm,
    ];
    return forms[this.currentStep] || null;
  }

  nextStep(): void {
    const steps = [
      this.personalForm,
      this.workForm,
      this.continueForm,
      this.payrollForm,
    ];
    const currentFormGroup = steps[this.currentStep];

    if (!currentFormGroup) return;

    if (this.currentStep === 0) {
      const documentType = this.personalForm.get('document_type')?.value;
      if (!documentType) {
        alert(
          '⚠️ Por favor, selecione um Tipo de Documento antes de continuar.',
        );
        this.personalForm.get('document_type')?.markAsTouched();
        return;
      }
    }

    currentFormGroup.markAllAsTouched();
    currentFormGroup.updateValueAndValidity();

    if (currentFormGroup.invalid) {
      this.logInvalidControls(currentFormGroup);
      return;
    }

    if (this.stepCompleted[this.currentStep]) {
      console.log(`Etapa ${this.currentStep} já concluída. Avançando...`);
      this.currentStep++;
      return;
    }

    if (this.currentStep === 3 && !this.savedEmployeeId) {
      console.error('Tentativa de acessar etapa 4 sem savedEmployeeId');
      this.handleError({
        message:
          'Dados do colaborador não disponíveis. Retorne à etapa anterior.',
      });
      return;
    }

    switch (this.currentStep) {
      case 0:
        this.submitPersonalStep();
        break;
      case 1:
        this.submitWorkStep();
        break;
      case 2:
        this.submitContinueStep();
        break;
      case 3:
        this.submitPayrollStep();
        break;
    }
  }

  private logInvalidControls(form: FormGroup, path: string = '') {
    Object.keys(form.controls).forEach((key) => {
      const control = form.get(key);
      const fullPath = path ? `${path}.${key}` : key;
      if (control instanceof FormGroup) {
        this.logInvalidControls(control, fullPath);
      } else {
        if (control?.invalid) {
          console.log(`Campo inválido: ${fullPath}`, {
            value: control.value,
            errors: control.errors,
            touched: control.touched,
          });
        }
      }
    });
  }

  // =========================================================
  //  ETAPA 1 — DADOS PESSOAIS
  // =========================================================

  private submitPersonalStep(): void {
    this.isSubmitting = true;
    const personalValues = this.personalForm.getRawValue();

    if (!personalValues.document_type) {
      this.isSubmitting = false;
      alert('⚠️ Selecione um Tipo de Documento antes de continuar.');
      this.personalForm.get('document_type')?.markAsTouched();
      return;
    }

    const issueDate = personalValues.documentIssueDate;
    const expireDate = personalValues.documentExpireDate;

    if (issueDate && expireDate) {
      const issue = new Date(issueDate);
      const expire = new Date(expireDate);

      if (expire < issue) {
        this.isSubmitting = false;
        alert('⚠️ A data de validade não pode ser anterior à data de emissão.');
        return;
      }
    }

    const personPayload = PersonMapper.toCreateDto(personalValues);

    this.personService
      .create(personPayload)
      .pipe(
        switchMap((savedPerson: PersonModel) => {
          // ✅ savedPerson é diretamente o PersonModel (HttpService normaliza)
          this.savedPersonId = savedPerson.id ?? null;
          this.savedPersonReference = savedPerson;

          const documentDto = DocumentMapper.toCreateDto(personalValues);

          return this.documentService.create(documentDto).pipe(
            switchMap((savedDoc: DocumentModel) => {
              // ✅ savedDoc é diretamente o DocumentModel
              if (!savedDoc?.id) {
                console.error('❌ Documento sem ID na resposta:', savedDoc);
                throw new Error(
                  'Falha ao criar o documento. Verifique os dados informados.',
                );
              }

              const personDocumentPayload = {
                personId: savedPerson.id!,
                documentId: savedDoc.id,
                obs: `Vínculo gerado via assistente para ${savedPerson.fullName}`,
                companyId: 1,
                isDeleted: false,
                uuid: crypto.randomUUID(),
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
              };

              return this.personDocumentService
                .create(personDocumentPayload)
                .pipe(map(() => savedPerson));
            }),
          );
        }),
      )
      .subscribe({
        next: () => {
          this.isSubmitting = false;
          this.stepCompleted[0] = true;
          this.currentStep = 1;
        },
        error: (err) => {
          console.error('❌ ERRO NA CRIAÇÃO:', err);
          this.isSubmitting = false;
          this.handleError(err);
        },
      });
  }

  // =========================================================
  //  ETAPA 2 — DADOS DE TRABALHO
  // =========================================================

  generateEmployeeCode(): string {
    const timestamp = Date.now().toString();
    const randomSuffix = Math.floor(Math.random() * 1000)
      .toString()
      .padStart(3, '0');
    return `EMP-${timestamp}-${randomSuffix}`;
  }

  private submitWorkStep(): void {
    this.isSubmitting = true;

    if (!this.savedPersonId) {
      console.log('Erro: savedPersonId é nulo ou indefinido', {
        savedPersonId: this.savedPersonId,
        savedPersonReference: this.savedPersonReference,
      });
      this.isSubmitting = false;
      return;
    }

    const workValues = this.workForm.getRawValue();
    const employeeCode = this.generateEmployeeCode();

    this.employeeService
      .create(
        EmployeeMapper.toCreateDto(
          workValues,
          this.savedPersonId,
          employeeCode,
        ),
      )
      .pipe(
        switchMap((savedEmployee: EmployeeModel) => {
          // ✅ savedEmployee é diretamente o EmployeeModel
          this.savedEmployeeId = savedEmployee.id ?? null;
          this.savedEmployeeReference = savedEmployee;

          const assignmentPayload = EmployeeMapper.toAssignmentDto(
            workValues,
            this.savedEmployeeId!,
          );
          return this.employeeBranchAssignmentService.create(assignmentPayload);
        }),
      )
      .subscribe({
        next: () => {
          this.isSubmitting = false;
          this.stepCompleted[1] = true;
          this.currentStep = 2;
        },
        error: (err) => {
          this.isSubmitting = false;
          this.handleError(err);
        },
      });
  }

  // =========================================================
  //  ETAPA 3 — EXPERIÊNCIAS PROFISSIONAIS
  // =========================================================

  private submitContinueStep(): void {
    this.isSubmitting = true;
    const continueValues = this.continueForm.getRawValue();
    const experiences: ExperienceModel[] =
      continueValues.professional_experience || [];

    if (experiences.length === 0) {
      this.isSubmitting = false;
      this.stepCompleted[2] = true;
      this.currentStep = 3;
      return;
    }

    const requests = experiences.map((exp: ExperienceModel) => {
      const payload = ExperienceMapper.toCreateDto(exp, this.savedPersonId!);
      return this.experienceService.create(payload);
    });

    forkJoin(requests).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.stepCompleted[2] = true;
        this.currentStep = 3;
      },
      error: (error: any) => {
        this.isSubmitting = false;
        this.handleError(error);
      },
    });
  }

  // =========================================================
  //  ETAPA 4 — FOLHA DE PAGAMENTO / CONTRATO
  // =========================================================

  private submitPayrollStep(): void {
    this.isSubmitting = true;

    if (!this.savedEmployeeId) {
      console.error('savedEmployeeId is null or undefined', {
        savedEmployeeId: this.savedEmployeeId,
        savedEmployeeReference: this.savedEmployeeReference,
      });
      this.handleError({
        message:
          'Erro: ID do colaborador não disponível. Por favor, recomece o processo.',
      });
      return;
    }

    const payrollValues = this.payrollForm.getRawValue();
    const contractPayload = ContractMapper.toCreateDto(
      payrollValues,
      this.savedEmployeeId,
    );

    // Se o ContractService expõe `save`, mantemos.
    // Caso contrário, trocar para `create`.
    this.contractService.save(contractPayload).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.stepCompleted[3] = true;
        this.showSuccessModal = true;
      },
      error: (error: any) => {
        this.isSubmitting = false;
        this.handleError(error);
      },
    });
  }

  // =========================================================
  //  MODAL / SUBMIT / ERROS
  // =========================================================

  closeSuccessModal(): void {
    this.showSuccessModal = false;
    this.router.navigate(['/hcm/gestao/colaboradores']);
  }

  submit(): void {
    this.nextStep();
  }

  private handleError(error: any): void {
    let message = 'Erro ao processar etapa do colaborador.';
    if (error.status === 400)
      message = 'Dados inválidos nesta etapa. Verifique os campos.';
    else if (error.status === 403)
      message =
        'Sua sessão expirou ou não tem permissões para salvar dados de pessoal.';
    else if (error.status === 409)
      message = 'Conflito de dados. Este registo já existe.';
    else if (error.status === 0)
      message = 'Erro de conexão. Verifique o estado do servidor hcm.';
    else if (error.message) message = error.message;
    alert(message);
  }
}
