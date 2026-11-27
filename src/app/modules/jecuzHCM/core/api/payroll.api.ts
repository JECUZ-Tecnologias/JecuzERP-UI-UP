import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { PayrollModel } from '../models/payroll.model';

@Injectable({
  providedIn: 'root',
})
export class PayrollApi {
  private readonly endpoint = 'payroll';

  constructor(private readonly apiHttp: ApiHttpService) {}

  process(data: Partial<PayrollModel>): Observable<PayrollModel> {
    return this.apiHttp.postTo<PayrollModel>('HCM', this.endpoint, data);
  }

  getById(id: string | number): Observable<PayrollModel> {
    return this.apiHttp.getByIdFrom<PayrollModel>('HCM', this.endpoint, id);
  }

  update(
    id: string | number,
    data: Partial<PayrollModel>,
  ): Observable<PayrollModel> {
    return this.apiHttp.putTo<PayrollModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      data,
    );
  }

  delete(id: string | number): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }

  getHistory(): Observable<PayrollModel[]> {
    return this.apiHttp.getFrom<PayrollModel>('HCM', this.endpoint);
  }
}
