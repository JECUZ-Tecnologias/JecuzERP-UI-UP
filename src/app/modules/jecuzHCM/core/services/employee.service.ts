import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { EmployeeApi } from '../api/employee.api';
import { EmployeeModel } from '../models/employee.model';
import { extractContent } from '@core/shared/utils/pagination.util';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  constructor(private employeeApi: EmployeeApi) {}

  getAll(params?: any): Observable<EmployeeModel[]> {
    return this.employeeApi.getAll(params);
  }

  getById(id: number | string): Observable<EmployeeModel> {
    return this.employeeApi.getById(id);
  }

  // Buscar employee por personId (usando getAll com filtro)
  findByPersonId(personId: number | string): Observable<EmployeeModel | null> {
    return this.employeeApi.getAll().pipe(
      map((response) => {
        const employees = extractContent<EmployeeModel>(response);
        return (
          employees.find((emp) => emp.personId === Number(personId)) || null
        );
      }),
    );
  }

  create(employee: Partial<EmployeeModel>): Observable<EmployeeModel> {
    return this.employeeApi.create(employee);
  }

  update(
    id: number | string,
    employee: Partial<EmployeeModel>,
  ): Observable<EmployeeModel> {
    return this.employeeApi.update(id, employee);
  }

  delete(id: number | string): Observable<void> {
    return this.employeeApi.delete(id);
  }
}
