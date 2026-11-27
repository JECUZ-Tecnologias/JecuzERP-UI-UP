import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { OvertimeTypeModel } from '../models/overtime-type.model';

@Injectable({
  providedIn: 'root',
})
export class OvertimeTypeApi {
  private readonly endpoint = 'overtimetype';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<OvertimeTypeModel[]> {
    return this.apiHttp.getFrom<OvertimeTypeModel>(
      'HCM',
      this.endpoint,
      options,
    );
  }

  getById(id: number | string): Observable<OvertimeTypeModel> {
    return this.apiHttp.getByIdFrom<OvertimeTypeModel>(
      'HCM',
      this.endpoint,
      id,
    );
  }

  create(data: Partial<OvertimeTypeModel>): Observable<OvertimeTypeModel> {
    return this.apiHttp.postTo<OvertimeTypeModel>('HCM', this.endpoint, data);
  }

  update(
    id: number | string,
    data: Partial<OvertimeTypeModel>,
  ): Observable<OvertimeTypeModel> {
    return this.apiHttp.putTo<OvertimeTypeModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      data,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
