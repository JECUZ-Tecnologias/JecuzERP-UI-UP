import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { EmployeeBranchAssignmentModel } from '../models/employee-branch-assignment.model';

@Injectable({
  providedIn: 'root',
})
export class EmployeeBranchAssignmentApi {
  private readonly endpoint = 'employee/branch/assignment';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<EmployeeBranchAssignmentModel[]> {
    return this.apiHttp.getFrom<EmployeeBranchAssignmentModel>(
      'HCM',
      this.endpoint,
      options,
    );
  }

  getById(id: number | string): Observable<EmployeeBranchAssignmentModel> {
    return this.apiHttp.getByIdFrom<EmployeeBranchAssignmentModel>(
      'HCM',
      this.endpoint,
      id,
    );
  }

  create(
    assignment: Partial<EmployeeBranchAssignmentModel>,
  ): Observable<EmployeeBranchAssignmentModel> {
    return this.apiHttp.postTo<EmployeeBranchAssignmentModel>(
      'HCM',
      this.endpoint,
      assignment,
    );
  }

  update(
    id: number | string,
    assignment: Partial<EmployeeBranchAssignmentModel>,
  ): Observable<EmployeeBranchAssignmentModel> {
    return this.apiHttp.putTo<EmployeeBranchAssignmentModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      assignment,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
