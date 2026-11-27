import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { AbsenceJustificationModel } from '../models/absence-justification.model';

@Injectable({
  providedIn: 'root',
})
export class AbsenceJustificationApi {
  private readonly endpoint = 'absencejustification';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<AbsenceJustificationModel[]> {
    return this.apiHttp.getFrom<AbsenceJustificationModel>(
      'HCM',
      this.endpoint,
      options,
    );
  }

  getById(id: number | string): Observable<AbsenceJustificationModel> {
    return this.apiHttp.getByIdFrom<AbsenceJustificationModel>(
      'HCM',
      this.endpoint,
      id,
    );
  }

  create(
    data: Partial<AbsenceJustificationModel>,
  ): Observable<AbsenceJustificationModel> {
    return this.apiHttp.postTo<AbsenceJustificationModel>(
      'HCM',
      this.endpoint,
      data,
    );
  }

  update(
    id: number | string,
    data: Partial<AbsenceJustificationModel>,
  ): Observable<AbsenceJustificationModel> {
    return this.apiHttp.putTo<AbsenceJustificationModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      data,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
