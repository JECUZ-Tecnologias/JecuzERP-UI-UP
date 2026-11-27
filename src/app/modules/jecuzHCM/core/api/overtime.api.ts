import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { OvertimeModel } from '../models/overtime.model';

@Injectable({
  providedIn: 'root',
})
export class OvertimeApi {
  private readonly endpoint = 'overtime';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<OvertimeModel[]> {
    return this.apiHttp.getFrom<OvertimeModel>('HCM', this.endpoint, options);
  }

  getById(id: number | string): Observable<OvertimeModel> {
    return this.apiHttp.getByIdFrom<OvertimeModel>('HCM', this.endpoint, id);
  }

  create(data: Partial<OvertimeModel>): Observable<OvertimeModel> {
    return this.apiHttp.postTo<OvertimeModel>('HCM', this.endpoint, data);
  }

  update(
    id: number | string,
    data: Partial<OvertimeModel>,
  ): Observable<OvertimeModel> {
    return this.apiHttp.putTo<OvertimeModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      data,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
