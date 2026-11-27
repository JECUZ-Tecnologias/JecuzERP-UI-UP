import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { JobRoleTypeModel } from '../models/job-role-type.model';

@Injectable({
  providedIn: 'root',
})
export class JobRoleTypeApi {
  private readonly endpoint = 'jobrole/type';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<JobRoleTypeModel[]> {
    return this.apiHttp.getFrom<JobRoleTypeModel>(
      'HCM',
      this.endpoint,
      options,
    );
  }

  getById(id: number | string): Observable<JobRoleTypeModel> {
    return this.apiHttp.getByIdFrom<JobRoleTypeModel>('HCM', this.endpoint, id);
  }

  create(data: Partial<JobRoleTypeModel>): Observable<JobRoleTypeModel> {
    return this.apiHttp.postTo<JobRoleTypeModel>('HCM', this.endpoint, data);
  }

  update(
    id: number | string,
    data: Partial<JobRoleTypeModel>,
  ): Observable<JobRoleTypeModel> {
    return this.apiHttp.putTo<JobRoleTypeModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      data,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
