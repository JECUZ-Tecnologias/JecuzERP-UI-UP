import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { BranchCostCenterModel } from '../models/branch-cost-center.model';

@Injectable({
  providedIn: 'root',
})
export class BranchCostCenterApi {
  private readonly endpoint = 'branch/costCenter';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<BranchCostCenterModel[]> {
    return this.apiHttp.getFrom<BranchCostCenterModel>(
      'HCM',
      this.endpoint,
      options,
    );
  }

  getById(id: number | string): Observable<BranchCostCenterModel> {
    return this.apiHttp.getByIdFrom<BranchCostCenterModel>(
      'HCM',
      this.endpoint,
      id,
    );
  }

  create(
    data: Partial<BranchCostCenterModel>,
  ): Observable<BranchCostCenterModel> {
    return this.apiHttp.postTo<BranchCostCenterModel>(
      'HCM',
      this.endpoint,
      data,
    );
  }

  update(
    id: number | string,
    data: Partial<BranchCostCenterModel>,
  ): Observable<BranchCostCenterModel> {
    return this.apiHttp.putTo<BranchCostCenterModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      data,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
