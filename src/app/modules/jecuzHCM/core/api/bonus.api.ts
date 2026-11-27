import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { BonusModel } from '../models/bonus.model';

@Injectable({
  providedIn: 'root',
})
export class BonusApi {
  private readonly endpoint = 'bonus';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<BonusModel[]> {
    return this.apiHttp.getFrom<BonusModel>('HCM', this.endpoint, options);
  }

  getById(id: number | string): Observable<BonusModel> {
    return this.apiHttp.getByIdFrom<BonusModel>('HCM', this.endpoint, id);
  }

  create(data: Partial<BonusModel>): Observable<BonusModel> {
    return this.apiHttp.postTo<BonusModel>('HCM', this.endpoint, data);
  }

  update(
    id: number | string,
    data: Partial<BonusModel>,
  ): Observable<BonusModel> {
    return this.apiHttp.putTo<BonusModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      data,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
