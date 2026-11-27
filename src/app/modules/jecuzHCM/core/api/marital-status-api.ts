import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { MaritalStatusModel } from '../models/marital-status.model';

@Injectable({
  providedIn: 'root',
})
export class MaritalStatusApi {
  private readonly endpoint = 'maritaltatus';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<MaritalStatusModel[]> {
    return this.apiHttp.getFrom<MaritalStatusModel>(
      'HCM',
      this.endpoint,
      options,
    );
  }

  getById(id: number | string): Observable<MaritalStatusModel> {
    return this.apiHttp.getByIdFrom<MaritalStatusModel>(
      'HCM',
      this.endpoint,
      id,
    );
  }

  create(status: Partial<MaritalStatusModel>): Observable<MaritalStatusModel> {
    return this.apiHttp.postTo<MaritalStatusModel>(
      'HCM',
      this.endpoint,
      status,
    );
  }

  update(
    id: number | string,
    status: Partial<MaritalStatusModel>,
  ): Observable<MaritalStatusModel> {
    return this.apiHttp.putTo<MaritalStatusModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      status,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
