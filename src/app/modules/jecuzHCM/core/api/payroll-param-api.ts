import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { PayrollParamModel } from '../models/payroll-param.model';

@Injectable({
  providedIn: 'root',
})
export class PayrollParamApi {
  private readonly endpoint = 'payrollparam';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<PayrollParamModel[]> {
    return this.apiHttp.getFrom<PayrollParamModel>(
      'HCM',
      this.endpoint,
      options,
    );
  }

  getById(id: number | string): Observable<PayrollParamModel> {
    return this.apiHttp.getByIdFrom<PayrollParamModel>(
      'HCM',
      this.endpoint,
      id,
    );
  }

  create(param: Partial<PayrollParamModel>): Observable<PayrollParamModel> {
    return this.apiHttp.postTo<PayrollParamModel>('HCM', this.endpoint, param);
  }

  update(
    id: number | string,
    param: Partial<PayrollParamModel>,
  ): Observable<PayrollParamModel> {
    return this.apiHttp.putTo<PayrollParamModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      param,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
