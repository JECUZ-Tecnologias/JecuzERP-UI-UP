import { Component, OnInit } from '@angular/core';

import { EmployeeWithPerson } from '@modules/admin/bonus/create-bonus/create-bonus';
import { PersonModel } from '@core/models/person.model';
import { EmployeeModel } from '@core/models/employee.model';
import { EmployeeService } from '@core/services/employee.service';
import { PersonService } from '@core/services/person.service';
import { forkJoin } from 'rxjs';

export interface EmployeeRow {
  id: number;
  name: string;
  role: string;
  department: string;
  status: string;
}

@Component({
  selector: 'app-employees-table',
  imports: [],
  templateUrl: './employees-table.html',
  styleUrls: ['./employees-table.scss'],
})
export class EmployeesTable implements OnInit {
  isSubmitting = false;
  errorMessage: string | null = null;

  employeesList: EmployeeWithPerson[] = [];
  isLoadingEmployees = false;

  constructor(
    private employeeService: EmployeeService,
    private personService: PersonService,
  ) {}

  dataSource: EmployeeRow[] = [
    {
      id: 1,
      name: 'Eren Jaegar',
      role: 'Developer',
      department: 'TI',
      status: 'Ativo',
    },
  ];

  getStatusClass(status: string): string {
    const map: Record<string, string> = {
      Ativo: 'status-active',
      'De férias': 'status-leave',
      'De Férias': 'status-leave',
      Inativo: 'status-inactive',
    };
    return map[status] ?? '';
  }

  ngOnInit(): void {
    this.loadEmployeesAndPersons();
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
      },
      error: (err) => {
        console.error('Erro ao carregar colaboradores e pessoas:', err);
        this.isLoadingEmployees = false;
      },
    });
  }
}
