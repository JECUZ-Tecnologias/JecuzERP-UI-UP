import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { TaxChargeModel } from '../models/tax-charge.model';

@Injectable({
  providedIn: 'root',
})
export class TaxChargeApi {
  private readonly endpoint = 'taxcharge';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<TaxChargeModel[]> {
    return this.apiHttp.getFrom<TaxChargeModel>('HCM', this.endpoint, options);
  }

  getById(id: number | string): Observable<TaxChargeModel> {
    return this.apiHttp.getByIdFrom<TaxChargeModel>('HCM', this.endpoint, id);
  }

  create(data: Partial<TaxChargeModel>): Observable<TaxChargeModel> {
    return this.apiHttp.postTo<TaxChargeModel>('HCM', this.endpoint, data);
  }

  update(
    id: number | string,
    data: Partial<TaxChargeModel>,
  ): Observable<TaxChargeModel> {
    return this.apiHttp.putTo<TaxChargeModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      data,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
