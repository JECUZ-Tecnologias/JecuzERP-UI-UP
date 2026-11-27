import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { TaxChargeTypeModel } from '../models/tax-charge-type.model';

@Injectable({
  providedIn: 'root',
})
export class TaxChargeTypeApi {
  private readonly endpoint = 'taxchargetype';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<TaxChargeTypeModel[]> {
    return this.apiHttp.getFrom<TaxChargeTypeModel>(
      'HCM',
      this.endpoint,
      options,
    );
  }

  getById(id: number | string): Observable<TaxChargeTypeModel> {
    return this.apiHttp.getByIdFrom<TaxChargeTypeModel>(
      'HCM',
      this.endpoint,
      id,
    );
  }

  create(data: Partial<TaxChargeTypeModel>): Observable<TaxChargeTypeModel> {
    return this.apiHttp.postTo<TaxChargeTypeModel>('HCM', this.endpoint, data);
  }

  update(
    id: number | string,
    data: Partial<TaxChargeTypeModel>,
  ): Observable<TaxChargeTypeModel> {
    return this.apiHttp.putTo<TaxChargeTypeModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      data,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
