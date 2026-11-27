import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { CityModel } from '../models/city.model';

@Injectable({
  providedIn: 'root',
})
export class CityApi {
  private readonly endpoint = 'city';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<CityModel[]> {
    return this.apiHttp.getFrom<CityModel>('JAIP', this.endpoint, options);
  }

  getById(id: number | string): Observable<CityModel> {
    return this.apiHttp.getByIdFrom<CityModel>('JAIP', this.endpoint, id);
  }

  create(city: Partial<CityModel>): Observable<CityModel> {
    return this.apiHttp.postTo<CityModel>('JAIP', this.endpoint, city);
  }

  update(id: number | string, city: Partial<CityModel>): Observable<CityModel> {
    return this.apiHttp.putTo<CityModel>(
      'JAIP',
      `${this.endpoint}/${id}`,
      city,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('JAIP', `${this.endpoint}/${id}`);
  }
}
