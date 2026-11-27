import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { DependentModel } from '../models/dependent.model';

@Injectable({
  providedIn: 'root',
})
export class DependentApi {
  private readonly endpoint = 'dependent';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getByEmployeeId(
    employeeId: number | string,
    options?: HttpOptions,
  ): Observable<DependentModel[]> {
    return this.apiHttp.getFrom<DependentModel>(
      'HCM',
      `${this.endpoint}/employee/${employeeId}`,
      options,
    );
  }

  create(data: Partial<DependentModel>): Observable<DependentModel> {
    return this.apiHttp.postTo<DependentModel>('HCM', this.endpoint, data);
  }

  update(
    id: number | string,
    data: Partial<DependentModel>,
  ): Observable<DependentModel> {
    return this.apiHttp.putTo<DependentModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      data,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
