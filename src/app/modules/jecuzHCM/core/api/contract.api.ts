import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { ContractModel } from '../models/contract.model';

@Injectable({
  providedIn: 'root',
})
export class ContractApi {
  private readonly endpoint = 'contract';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<ContractModel[]> {
    return this.apiHttp.getFrom<ContractModel>('HCM', this.endpoint, options);
  }

  getById(id: number | string): Observable<ContractModel> {
    return this.apiHttp.getByIdFrom<ContractModel>('HCM', this.endpoint, id);
  }

  create(contract: Partial<ContractModel>): Observable<ContractModel> {
    return this.apiHttp.postTo<ContractModel>('HCM', this.endpoint, contract);
  }

  update(
    id: number | string,
    contract: Partial<ContractModel>,
  ): Observable<ContractModel> {
    return this.apiHttp.putTo<ContractModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      contract,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
