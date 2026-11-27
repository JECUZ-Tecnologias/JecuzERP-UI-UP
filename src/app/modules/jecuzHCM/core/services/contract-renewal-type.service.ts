import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ContractRenewalTypeApi } from '../api/contract-renewal-type.api';
import { ContractRenewalTypeModel } from '../models/contract-renewal-type.model';

@Injectable({ providedIn: 'root' })
export class ContractRenewalTypeService {
  constructor(private api: ContractRenewalTypeApi) {}

  getAll(params?: any): Observable<ContractRenewalTypeModel[]> {
    return this.api.getAll(params);
  }

  getById(id: number | string): Observable<ContractRenewalTypeModel> {
    return this.api.getById(id);
  }

  create(data: Partial<ContractRenewalTypeModel>): Observable<ContractRenewalTypeModel> {
    return this.api.create(data);
  }

  save(data: Partial<ContractRenewalTypeModel>): Observable<ContractRenewalTypeModel> {
    return data.id ? this.api.update(data.id, data) : this.api.create(data);
  }

  delete(id: number | string): Observable<void> {
    return this.api.delete(id);
  }
} 