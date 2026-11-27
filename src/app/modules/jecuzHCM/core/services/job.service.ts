import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { JobApi } from '../api/job-api';
import { JobModel } from '../models/job.model';

@Injectable({
  providedIn: 'root',
})
export class JobService {
  constructor(private typesApi: JobApi) {}

  getAll(params?: any): Observable<JobModel[]> {
    return this.typesApi.getAll(params);
  }

  getById(id: number | string): Observable<JobModel> {
    return this.typesApi.getById(id);
  }

  create(job: JobModel): Observable<JobModel> {
    if (job.code) job.code = job.code.toUpperCase().trim();
    return this.typesApi.create(job);
  }

  update(id: number | string, job: JobModel): Observable<JobModel> {
    if (job.code) job.code = job.code.toUpperCase().trim();
    return this.typesApi.update(id, job);
  }

  delete(id: number | string): Observable<void> {
    return this.typesApi.delete(id);
  }
}
