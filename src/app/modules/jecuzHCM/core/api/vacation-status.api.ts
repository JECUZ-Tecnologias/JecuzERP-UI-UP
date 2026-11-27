import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { VacationStatusModel } from '../models/vacation-status.model';

@Injectable({
  providedIn: 'root',
})
export class VacationStatusApi {
  private readonly endpoint = 'vacationtatus';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<VacationStatusModel[]> {
    return this.apiHttp.getFrom<VacationStatusModel>(
      'HCM',
      this.endpoint,
      options,
    );
  }

  getById(id: number | string): Observable<VacationStatusModel> {
    return this.apiHttp.getByIdFrom<VacationStatusModel>(
      'HCM',
      this.endpoint,
      id,
    );
  }

  create(data: Partial<VacationStatusModel>): Observable<VacationStatusModel> {
    return this.apiHttp.postTo<VacationStatusModel>('HCM', this.endpoint, data);
  }

  update(
    id: number | string,
    data: Partial<VacationStatusModel>,
  ): Observable<VacationStatusModel> {
    return this.apiHttp.putTo<VacationStatusModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      data,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
