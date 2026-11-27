import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { ContractRenewalTypeModel } from '../models/contract-renewal-type.model';

@Injectable({
  providedIn: 'root',
})
export class ContractRenewalTypeApi {
  private readonly endpoint = 'contract/renewal/type';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<ContractRenewalTypeModel[]> {
    return this.apiHttp.getFrom<ContractRenewalTypeModel>(
      'HCM',
      this.endpoint,
      options,
    );
  }

  getById(id: number | string): Observable<ContractRenewalTypeModel> {
    return this.apiHttp.getByIdFrom<ContractRenewalTypeModel>(
      'HCM',
      this.endpoint,
      id,
    );
  }

  create(
    data: Partial<ContractRenewalTypeModel>,
  ): Observable<ContractRenewalTypeModel> {
    return this.apiHttp.postTo<ContractRenewalTypeModel>(
      'HCM',
      this.endpoint,
      data,
    );
  }

  update(
    id: number | string,
    data: Partial<ContractRenewalTypeModel>,
  ): Observable<ContractRenewalTypeModel> {
    return this.apiHttp.putTo<ContractRenewalTypeModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      data,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
