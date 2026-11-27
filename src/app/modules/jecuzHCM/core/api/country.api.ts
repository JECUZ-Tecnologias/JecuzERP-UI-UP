import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { CountryModel } from '../models/country.model';

@Injectable({
  providedIn: 'root',
})
export class CountryApi {
  private readonly endpoint = 'country';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<CountryModel[]> {
    return this.apiHttp.getFrom<CountryModel>('JAIP', this.endpoint, options);
  }

  getById(id: number | string): Observable<CountryModel> {
    return this.apiHttp.getByIdFrom<CountryModel>('JAIP', this.endpoint, id);
  }
}
