import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PayrollParamApi } from '../api/payroll-param-api'; 
import { PayrollParamModel } from '../models/payroll-param.model';

@Injectable({
  providedIn: 'root'
})
export class PayrollParamService {

  constructor(private typesApi: PayrollParamApi) {}

  getAll(params?: any): Observable<PayrollParamModel[]> {
    return this.typesApi.getAll(params);
  }

  getById(id: number | string): Observable<PayrollParamModel> {
    return this.typesApi.getById(id);
  }

  create(param: PayrollParamModel): Observable<PayrollParamModel> {
    if (param.code) param.code = param.code.toUpperCase().trim();
    return this.typesApi.create(param);
  }

  update(id: number | string, param: PayrollParamModel): Observable<PayrollParamModel> {
    if (param.code) param.code = param.code.toUpperCase().trim();
    return this.typesApi.update(id, param);
  }

  delete(id: number | string): Observable<void> {
    return this.typesApi.delete(id);
  }
}