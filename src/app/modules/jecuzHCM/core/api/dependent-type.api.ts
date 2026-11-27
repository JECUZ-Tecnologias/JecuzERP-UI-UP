import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { DependentTypeModel } from '../models/dependent-type.model';

@Injectable({
  providedIn: 'root',
})
export class DependentTypeApi {
  private readonly endpoint = 'dependenttype';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<DependentTypeModel[]> {
    return this.apiHttp.getFrom<DependentTypeModel>(
      'HCM',
      this.endpoint,
      options,
    );
  }

  create(data: Partial<DependentTypeModel>): Observable<DependentTypeModel> {
    return this.apiHttp.postTo<DependentTypeModel>('HCM', this.endpoint, data);
  }

  update(
    id: number | string,
    data: Partial<DependentTypeModel>,
  ): Observable<DependentTypeModel> {
    return this.apiHttp.putTo<DependentTypeModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      data,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
