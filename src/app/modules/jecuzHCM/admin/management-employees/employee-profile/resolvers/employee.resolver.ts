import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { forkJoin, of, switchMap } from 'rxjs';
import { PersonService } from '@core/services/person.service';
import { ContractService } from '@core/services/contract.service';
import { EmployeeService } from '@core/services/employee.service';
import { ExperienceService } from '@core/services/experience.service';
import { PersonDocumentService } from '@core/services/person-document.service';

export const employeeResolver: ResolveFn<any> = (route) => {
  const personId = Number(route.paramMap.get('id'));

  const personService = inject(PersonService);
  const employeeService = inject(EmployeeService);
  const contractService = inject(ContractService);
  const experienceService = inject(ExperienceService);
  const personDocumentService = inject(PersonDocumentService);

  // 1. Busca a pessoa
  return personService.getById(personId).pipe(
    switchMap((person) => {
      // 2. Busca o employee usando personId
      return employeeService.findByPersonId(personId).pipe(
        switchMap((employee) => {
          if (!employee) {
            // Se não encontrar employee, busca apenas experiências (que usam personId)
            return forkJoin({
              employee: of(person),
              work: of(null),
              payroll: of(null),
              experiences: experienceService.findByPersonId(personId), // Usa personId
              personDocuments: personDocumentService.findByPersonId(personId), // Usa personId
            });
          }

          // 3. Busca contrato usando employee.id e experiências usando personId
          return forkJoin({
            employee: of(person),
            work: of(employee),
            payroll: contractService.findByEmployeeId(employee.id!), // Usa employeeId
            experiences: experienceService.findByPersonId(personId), // Usa personId
            personDocuments: personDocumentService.findByPersonId(personId), // Usa personId
          });
        }),
      );
    }),
  );
};
