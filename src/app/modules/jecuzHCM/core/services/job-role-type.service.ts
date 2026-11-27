import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { JobRoleTypeApi } from '../api/job-role-type.api';
import { JobRoleTypeModel } from '../models/job-role-type.model';

@Injectable({ providedIn: 'root' })
export class JobRoleTypeService {
  private cache: JobRoleTypeModel[] = [];

  constructor(private jobRoleTypeApi: JobRoleTypeApi) {}

  getAll(params?: any): Observable<JobRoleTypeModel[]> {
    if (params) return this.jobRoleTypeApi.getAll(params);

    if (this.cache.length > 0) return of(this.cache);

    return this.jobRoleTypeApi
      .getAll()
      .pipe(tap((data) => (this.cache = data)));
  }

  save(data: Partial<JobRoleTypeModel>): Observable<JobRoleTypeModel> {
    this.cache = [];
    return data.id
      ? this.jobRoleTypeApi.update(data.id, data)
      : this.jobRoleTypeApi.create(data);
  }

  delete(id: number | string): Observable<void> {
    this.cache = [];
    return this.jobRoleTypeApi.delete(id);
  }
}
