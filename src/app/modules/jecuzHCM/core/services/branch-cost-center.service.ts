import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BranchCostCenterApi } from '../api/branch-cost-center.api';
import { BranchCostCenterModel } from '../models/branch-cost-center.model';

@Injectable({ providedIn: 'root' })
export class BranchCostCenterService {
  constructor(private branchCostCenterApi: BranchCostCenterApi) {}

  getAll(params?: any): Observable<BranchCostCenterModel[]> {
    return this.branchCostCenterApi.getAll(params);
  }

  getById(id: number | string): Observable<BranchCostCenterModel> {
    return this.branchCostCenterApi.getById(id);
  }

  create(
    data: Partial<BranchCostCenterModel>,
  ): Observable<BranchCostCenterModel> {
    return this.branchCostCenterApi.create(data);
  }

  update(
    id: number | string,
    data: Partial<BranchCostCenterModel>,
  ): Observable<BranchCostCenterModel> {
    return this.branchCostCenterApi.update(id, data);
  }

  delete(id: number | string): Observable<void> {
    return this.branchCostCenterApi.delete(id);
  }
}
