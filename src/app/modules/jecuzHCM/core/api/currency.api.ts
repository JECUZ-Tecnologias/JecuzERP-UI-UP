import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { CurrencyModel } from '../models/currency.model';

@Injectable({
  providedIn: 'root',
})
export class CurrencyApi {
  private readonly endpoint = 'currency';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<CurrencyModel[]> {
    return this.apiHttp.getFrom<CurrencyModel>('HCM', this.endpoint, options);
  }

  getById(id: number | string): Observable<CurrencyModel> {
    return this.apiHttp.getByIdFrom<CurrencyModel>('HCM', this.endpoint, id);
  }

  create(currency: Partial<CurrencyModel>): Observable<CurrencyModel> {
    return this.apiHttp.postTo<CurrencyModel>('HCM', this.endpoint, currency);
  }

  update(
    id: number | string,
    currency: Partial<CurrencyModel>,
  ): Observable<CurrencyModel> {
    return this.apiHttp.putTo<CurrencyModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      currency,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
