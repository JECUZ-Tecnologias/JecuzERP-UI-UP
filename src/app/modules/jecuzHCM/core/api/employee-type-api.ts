import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { EmployeeTypeModel } from '../models/employee-type.model';

@Injectable({
  providedIn: 'root',
})
export class EmployeeTypeApi {
  private readonly endpoint = 'employeetype';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<EmployeeTypeModel[]> {
    return this.apiHttp.getFrom<EmployeeTypeModel>(
      'HCM',
      this.endpoint,
      options,
    );
  }

  getById(id: number | string): Observable<EmployeeTypeModel> {
    return this.apiHttp.getByIdFrom<EmployeeTypeModel>(
      'HCM',
      this.endpoint,
      id,
    );
  }

  create(type: Partial<EmployeeTypeModel>): Observable<EmployeeTypeModel> {
    return this.apiHttp.postTo<EmployeeTypeModel>('HCM', this.endpoint, type);
  }

  update(
    id: number | string,
    type: Partial<EmployeeTypeModel>,
  ): Observable<EmployeeTypeModel> {
    return this.apiHttp.putTo<EmployeeTypeModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      type,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
