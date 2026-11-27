import { Component, OnInit } from '@angular/core';

import {
  ReactiveFormsModule,
  Validators,
  NonNullableFormBuilder,
  FormGroup,
} from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { forkJoin } from 'rxjs';
import { BonusService } from '@core/services/bonus.service';
import { EmployeeService } from '@core/services/employee.service';
import { PersonService } from '@core/services/person.service';
import { EmployeeModel } from '@core/models/employee.model';
import { PersonModel } from '@core/models/person.model';

export interface EmployeeWithPerson {
  id: number;
  displayName: string;
}

@Component({
  selector: 'app-create-bonus',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './create-bonus.html',
  styleUrls: ['./create-bonus.scss'],
})
export class CreateBonus implements OnInit {
  form!: FormGroup;
  isSubmitting = false;
  errorMessage: string | null = null;
  isEditMode = false;
  bonusId: string | number | null = null;

  employeesList: EmployeeWithPerson[] = [];
  isLoadingEmployees = false;

  constructor(
    private fb: NonNullableFormBuilder,
    private bonusService: BonusService,
    private employeeService: EmployeeService,
    private personService: PersonService,
    private router: Router,
    private route: ActivatedRoute,
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.loadEmployeesAndPersons();
  }

  private initForm(): void {
    this.form = this.fb.group({
      id: [null],
      employeeId: [null, [Validators.required]],
      referenceYear: [
        new Date().getFullYear(),
        [Validators.required, Validators.min(2000)],
      ],
      type: ['', [Validators.required]],
      amount: [0, [Validators.required, Validators.min(0)]],
      approved: [true, [Validators.required]],
      paymentDate: [new Date().toISOString(), [Validators.required]],
      companyId: ['1', [Validators.required]],
      createdAt: [new Date().toISOString()],
      updatedAt: [new Date().toISOString()],
    });
  }

  private loadEmployeesAndPersons(): void {
    this.isLoadingEmployees = true;

    forkJoin({
      employeesResponse: this.employeeService.getAll(),
      personsResponse: this.personService.getAll(),
    }).subscribe({
      next: ({ employeesResponse, personsResponse }) => {
        const employees: EmployeeModel[] = Array.isArray(employeesResponse)
          ? employeesResponse
          : (employeesResponse as any)?.data ||
            (employeesResponse as any)?.content ||
            [];

        const persons: PersonModel[] = Array.isArray(personsResponse)
          ? personsResponse
          : (personsResponse as any)?.data ||
            (personsResponse as any)?.content ||
            [];

        // Criar um Map para busca rápida de Person pelo ID
        const personMap = new Map<number, PersonModel>();
        persons.forEach((p) => {
          if (p.id) {
            personMap.set(p.id, p);
          }
        });

        // Filtrar e mapear apenas quem tem a correspondência exata (emp.personId === person.id)
        this.employeesList = employees
          .filter(
            (emp) =>
              emp.id !== undefined &&
              emp.personId &&
              personMap.has(emp.personId),
          )
          .map((emp) => {
            const person = personMap.get(emp.personId!)!;
            const name =
              person.fullName ||
              `${person.firstName || ''} ${person.lastName || ''}`.trim();

            return {
              id: emp.id!,
              displayName: name,
            };
          })
          .sort((a, b) => a.displayName.localeCompare(b.displayName));

        this.isLoadingEmployees = false;

        // Verificar o modo de edição APÓS os colaboradores estarem carregados
        this.checkEditMode();
      },
      error: (err) => {
        console.error('Erro ao carregar colaboradores e pessoas:', err);
        this.isLoadingEmployees = false;
        this.checkEditMode();
      },
    });
  }

  private checkEditMode(): void {
    this.bonusId = this.route.snapshot.paramMap.get('id');

    if (this.bonusId) {
      this.isEditMode = true;
      this.isSubmitting = true;

      this.bonusService.getById(this.bonusId).subscribe({
        next: (data) => {
          if (data) {
            this.form.patchValue(data);
          }
          this.isSubmitting = false;
        },
        error: (err) => {
          console.error('Erro ao obter bónus:', err);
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

    if (this.isEditMode && this.bonusId) {
      this.bonusService.update(this.bonusId, this.form.value).subscribe({
        next: () => this.handleSuccess(),
        error: (err) => this.handleError(err),
      });
    } else {
      this.bonusService.create(this.form.value).subscribe({
        next: () => this.handleSuccess(),
        error: (err) => this.handleError(err),
      });
    }
  }

  private handleSuccess(): void {
    this.isSubmitting = false;
    this.router.navigate(['/hcm/bonus']);
  }

  private handleError(err: any): void {
    console.error('Erro ao salvar bónus:', err);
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
