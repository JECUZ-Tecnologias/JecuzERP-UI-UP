import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { EmployeeModel } from '../models/employee.model';

@Injectable({
  providedIn: 'root',
})
export class EmployeeApi {
  private readonly endpoint = 'employee';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<EmployeeModel[]> {
    return this.apiHttp.getFrom<EmployeeModel>('HCM', this.endpoint, options);
  }

  getById(id: number | string): Observable<EmployeeModel> {
    return this.apiHttp.getByIdFrom<EmployeeModel>('HCM', this.endpoint, id);
  }

  create(employee: Partial<EmployeeModel>): Observable<EmployeeModel> {
    return this.apiHttp.postTo<EmployeeModel>('HCM', this.endpoint, employee);
  }

  update(
    id: number | string,
    employee: Partial<EmployeeModel>,
  ): Observable<EmployeeModel> {
    return this.apiHttp.putTo<EmployeeModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      employee,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
