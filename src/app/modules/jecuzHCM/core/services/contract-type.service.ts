import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ContractTypeApi } from '../api/contract-type-api';
import { ContractTypeModel } from '@core/models/contract-type.model';

@Injectable({
  providedIn: 'root',
})
export class ContractTypeService {
  constructor(private typesApi: ContractTypeApi) {}

  getAll(params?: any): Observable<ContractTypeModel[]> {
    return this.typesApi.getAll(params);
  }

  getById(id: number | string): Observable<ContractTypeModel> {
    return this.typesApi.getById(id);
  }

  create(type: ContractTypeModel): Observable<ContractTypeModel> {
    if (type.code) type.code = type.code.toUpperCase().trim();
    return this.typesApi.create(type);
  }

  update(
    id: number | string,
    type: ContractTypeModel,
  ): Observable<ContractTypeModel> {
    if (type.code) type.code = type.code.toUpperCase().trim();
    return this.typesApi.update(id, type);
  }

  delete(id: number | string): Observable<void> {
    return this.typesApi.delete(id);
  }
}
