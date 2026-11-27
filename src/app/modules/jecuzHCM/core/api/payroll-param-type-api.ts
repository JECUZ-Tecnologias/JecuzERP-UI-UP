import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { PayrollParamTypeModel } from '../models/payroll-param-type.model';

@Injectable({
  providedIn: 'root',
})
export class PayrollParamTypeApi {
  private readonly endpoint = 'payrollparamtype';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<PayrollParamTypeModel[]> {
    return this.apiHttp.getFrom<PayrollParamTypeModel>(
      'HCM',
      this.endpoint,
      options,
    );
  }

  getById(id: number | string): Observable<PayrollParamTypeModel> {
    return this.apiHttp.getByIdFrom<PayrollParamTypeModel>(
      'HCM',
      this.endpoint,
      id,
    );
  }

  create(
    type: Partial<PayrollParamTypeModel>,
  ): Observable<PayrollParamTypeModel> {
    return this.apiHttp.postTo<PayrollParamTypeModel>(
      'HCM',
      this.endpoint,
      type,
    );
  }

  update(
    id: number | string,
    type: Partial<PayrollParamTypeModel>,
  ): Observable<PayrollParamTypeModel> {
    return this.apiHttp.putTo<PayrollParamTypeModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      type,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
