import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { IncentiveModel } from '../models/incentive.model';

@Injectable({
  providedIn: 'root',
})
export class IncentiveApi {
  private readonly endpoint = 'incentive';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<IncentiveModel[]> {
    return this.apiHttp.getFrom<IncentiveModel>('HCM', this.endpoint, options);
  }

  getById(id: number | string): Observable<IncentiveModel> {
    return this.apiHttp.getByIdFrom<IncentiveModel>('HCM', this.endpoint, id);
  }

  create(data: Partial<IncentiveModel>): Observable<IncentiveModel> {
    return this.apiHttp.postTo<IncentiveModel>('HCM', this.endpoint, data);
  }

  update(
    id: number | string,
    data: Partial<IncentiveModel>,
  ): Observable<IncentiveModel> {
    return this.apiHttp.putTo<IncentiveModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      data,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
