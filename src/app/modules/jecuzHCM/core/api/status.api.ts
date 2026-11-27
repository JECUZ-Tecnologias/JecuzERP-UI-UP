import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { StatusModel } from '../models/status.model';

@Injectable({
  providedIn: 'root',
})
export class StatusApi {
  private readonly endpoint = 'status';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<StatusModel[]> {
    return this.apiHttp.getFrom<StatusModel>('HCM', this.endpoint, options);
  }

  getById(id: number | string): Observable<StatusModel> {
    return this.apiHttp.getByIdFrom<StatusModel>('HCM', this.endpoint, id);
  }

  create(data: StatusModel): Observable<StatusModel> {
    return this.apiHttp.postTo<StatusModel>('HCM', this.endpoint, data);
  }

  update(id: number | string, data: StatusModel): Observable<StatusModel> {
    return this.apiHttp.putTo<StatusModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      data,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
