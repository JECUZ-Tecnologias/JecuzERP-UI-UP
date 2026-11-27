import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { VacationModel } from '../models/vacation.model';

@Injectable({
  providedIn: 'root',
})
export class VacationApi {
  private readonly endpoint = 'vacation';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<VacationModel[]> {
    return this.apiHttp.getFrom<VacationModel>('HCM', this.endpoint, options);
  }

  getById(id: number | string): Observable<VacationModel> {
    return this.apiHttp.getByIdFrom<VacationModel>('HCM', this.endpoint, id);
  }

  create(data: Partial<VacationModel>): Observable<VacationModel> {
    return this.apiHttp.postTo<VacationModel>('HCM', this.endpoint, data);
  }

  update(
    id: number | string,
    data: Partial<VacationModel>,
  ): Observable<VacationModel> {
    return this.apiHttp.putTo<VacationModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      data,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
