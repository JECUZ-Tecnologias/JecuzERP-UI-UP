import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { JobModel } from '../models/job.model';

@Injectable({
  providedIn: 'root',
})
export class JobApi {
  private readonly endpoint = 'jobrole';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<JobModel[]> {
    return this.apiHttp.getFrom<JobModel>('HCM', this.endpoint, options);
  }

  getById(id: number | string): Observable<JobModel> {
    return this.apiHttp.getByIdFrom<JobModel>('HCM', this.endpoint, id);
  }

  create(job: Partial<JobModel>): Observable<JobModel> {
    return this.apiHttp.postTo<JobModel>('HCM', this.endpoint, job);
  }

  update(id: number | string, job: Partial<JobModel>): Observable<JobModel> {
    return this.apiHttp.putTo<JobModel>('HCM', `${this.endpoint}/${id}`, job);
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
