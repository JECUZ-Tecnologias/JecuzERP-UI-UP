import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IncentiveApi } from '../api/incentive.api';
import { IncentiveModel } from '../models/incentive.model';

@Injectable({
  providedIn: 'root',
})
export class IncentiveService {
  constructor(private incentiveApi: IncentiveApi) {}

  getAll(params?: any): Observable<IncentiveModel[]> {
    return this.incentiveApi.getAll(params);
  }

  getById(id: number | string): Observable<IncentiveModel> {
    return this.incentiveApi.getById(id);
  }

  create(incentive: IncentiveModel): Observable<IncentiveModel> {
    if (incentive.type) incentive.type = incentive.type.trim();
    if (incentive.criteria) incentive.criteria = incentive.criteria.trim();
    return this.incentiveApi.create(incentive);
  }

  update(
    id: number | string,
    incentive: IncentiveModel,
  ): Observable<IncentiveModel> {
    if (incentive.type) incentive.type = incentive.type.trim();
    if (incentive.criteria) incentive.criteria = incentive.criteria.trim();
    return this.incentiveApi.update(id, incentive);
  }

  delete(id: number | string): Observable<void> {
    return this.incentiveApi.delete(id);
  }
}
