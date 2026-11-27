import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { Department } from '../models';

@Injectable({
  providedIn: 'root',
})
export class OrganicStructureApi {
  private readonly endpoint = 'branch';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<Department[]> {
    return this.apiHttp.getFrom<Department>('HCM', this.endpoint, options);
  }

  getById(id: number | string): Observable<Department> {
    return this.apiHttp.getByIdFrom<Department>('HCM', this.endpoint, id);
  }

  create(department: Partial<Department>): Observable<Department> {
    return this.apiHttp.postTo<Department>('HCM', this.endpoint, department);
  }

  update(id: number | string, department: Department): Observable<Department> {
    return this.apiHttp.putTo<Department>(
      'HCM',
      `${this.endpoint}/${id}`,
      department,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
