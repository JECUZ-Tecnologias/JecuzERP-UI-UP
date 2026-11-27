import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { EmployeeTypeApi } from '../api/employee-type-api';
import { EmployeeTypeModel } from '../models/employee-type.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeTypeService {

  constructor(private typesApi: EmployeeTypeApi) {}

  getAll(params?: any): Observable<EmployeeTypeModel[]> {
    return this.typesApi.getAll(params);
  }

  getById(id: number | string): Observable<EmployeeTypeModel> {
    return this.typesApi.getById(id);
  }

  create(type: EmployeeTypeModel): Observable<EmployeeTypeModel> {
    if (type.code) type.code = type.code.toUpperCase().trim();
    return this.typesApi.create(type);
  }

  update(id: number | string, type: EmployeeTypeModel): Observable<EmployeeTypeModel> {
    if (type.code) type.code = type.code.toUpperCase().trim();
    return this.typesApi.update(id, type);
  }

  delete(id: number | string): Observable<void> {
    return this.typesApi.delete(id);
  }
}