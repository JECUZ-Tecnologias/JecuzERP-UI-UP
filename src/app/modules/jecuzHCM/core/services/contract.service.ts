import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ContractApi } from '../api/contract.api';
import { ContractModel } from '../models/contract.model';
import { extractContent } from '@core/shared/utils/pagination.util';

@Injectable({ providedIn: 'root' })
export class ContractService {
  constructor(private contractApi: ContractApi) {}

  getAll(params?: any): Observable<ContractModel[]> {
    return this.contractApi.getAll(params);
  }

  getById(id: number | string): Observable<ContractModel> {
    return this.contractApi.getById(id);
  }

  // Buscar contrato por employeeId (usando getAll com filtro)
  findByEmployeeId(
    employeeId: number | string,
  ): Observable<ContractModel | null> {
    return this.contractApi.getAll().pipe(
      map((response) => {
        const contracts = extractContent<ContractModel>(response);
        return (
          contracts.find((c) => c.employeeId === Number(employeeId)) || null
        );
      }),
    );
  }

  create(contract: Partial<ContractModel>): Observable<ContractModel> {
    return this.contractApi.create(contract);
  }

  update(
    id: number | string,
    contract: Partial<ContractModel>,
  ): Observable<ContractModel> {
    return this.contractApi.update(id, contract);
  }

  save(contract: Partial<ContractModel>): Observable<ContractModel> {
    return contract.id
      ? this.update(contract.id, contract)
      : this.create(contract);
  }

  delete(id: number | string): Observable<void> {
    return this.contractApi.delete(id);
  }
}
