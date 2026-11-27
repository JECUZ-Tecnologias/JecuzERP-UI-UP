import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { PayrollParamItemModel } from '../models/payroll-param-item.model';

@Injectable({
  providedIn: 'root',
})
export class PayrollParamItemApi {
  private readonly endpoint = 'payrollparamitem';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<PayrollParamItemModel[]> {
    return this.apiHttp.getFrom<PayrollParamItemModel>(
      'HCM',
      this.endpoint,
      options,
    );
  }

  getById(id: number | string): Observable<PayrollParamItemModel> {
    return this.apiHttp.getByIdFrom<PayrollParamItemModel>(
      'HCM',
      this.endpoint,
      id,
    );
  }

  create(
    data: Partial<PayrollParamItemModel>,
  ): Observable<PayrollParamItemModel> {
    return this.apiHttp.postTo<PayrollParamItemModel>(
      'HCM',
      this.endpoint,
      data,
    );
  }

  update(
    id: number | string,
    data: Partial<PayrollParamItemModel>,
  ): Observable<PayrollParamItemModel> {
    return this.apiHttp.putTo<PayrollParamItemModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      data,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
