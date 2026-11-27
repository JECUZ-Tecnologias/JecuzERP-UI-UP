import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PayrollParamItemApi } from '../api/payroll-param-item.api';
import { PayrollParamItemModel } from '../models/payroll-param-item.model';

@Injectable({
  providedIn: 'root',
})
export class PayrollParamItemService {
  constructor(private payrollParamItemApi: PayrollParamItemApi) {}

  getAll(params?: any): Observable<PayrollParamItemModel[]> {
    return this.payrollParamItemApi.getAll(params);
  }

  getById(id: number | string): Observable<PayrollParamItemModel> {
    return this.payrollParamItemApi.getById(id);
  }

  create(item: PayrollParamItemModel): Observable<PayrollParamItemModel> {
    return this.payrollParamItemApi.create(item);
  }

  update(
    id: number | string,
    item: PayrollParamItemModel,
  ): Observable<PayrollParamItemModel> {
    return this.payrollParamItemApi.update(id, item);
  }

  delete(id: number | string): Observable<void> {
    return this.payrollParamItemApi.delete(id);
  }
}
