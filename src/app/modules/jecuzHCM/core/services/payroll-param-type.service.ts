import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PayrollParamTypeApi } from '../api/payroll-param-type-api'; 
import { PayrollParamTypeModel } from '../models/payroll-param-type.model';

@Injectable({
  providedIn: 'root'
})
export class PayrollParamTypeService {

  constructor(private typesApi: PayrollParamTypeApi) {}

  getAll(params?: any): Observable<PayrollParamTypeModel[]> {
    return this.typesApi.getAll(params);
  }

  getById(id: number | string): Observable<PayrollParamTypeModel> {
    return this.typesApi.getById(id);
  }

  create(type: PayrollParamTypeModel): Observable<PayrollParamTypeModel> {
    return this.typesApi.create(type);
  }

  update(id: number | string, type: PayrollParamTypeModel): Observable<PayrollParamTypeModel> {
    return this.typesApi.update(id, type);
  }

  delete(id: number | string): Observable<void> {
    return this.typesApi.delete(id);
  }
}