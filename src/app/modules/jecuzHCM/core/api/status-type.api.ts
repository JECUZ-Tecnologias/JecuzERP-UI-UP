import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { StatusTypeModel } from '../models/status-type.model';

@Injectable({
  providedIn: 'root',
})
export class StatusTypeApi {
  private readonly endpoint = 'statustype';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<StatusTypeModel[]> {
    return this.apiHttp.getFrom<StatusTypeModel>('HCM', this.endpoint, options);
  }

  getById(id: number | string): Observable<StatusTypeModel> {
    return this.apiHttp.getByIdFrom<StatusTypeModel>('HCM', this.endpoint, id);
  }

  create(statusType: StatusTypeModel): Observable<StatusTypeModel> {
    return this.apiHttp.postTo<StatusTypeModel>(
      'HCM',
      this.endpoint,
      statusType,
    );
  }

  update(
    id: number | string,
    statusType: StatusTypeModel,
  ): Observable<StatusTypeModel> {
    return this.apiHttp.putTo<StatusTypeModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      statusType,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
