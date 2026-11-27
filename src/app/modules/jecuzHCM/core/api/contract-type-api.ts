import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { ContractTypeModel } from '../models/contract-type.model';

@Injectable({
  providedIn: 'root',
})
export class ContractTypeApi {
  private readonly endpoint = 'contractType';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<ContractTypeModel[]> {
    return this.apiHttp.getFrom<ContractTypeModel>(
      'HCM',
      this.endpoint,
      options,
    );
  }

  getById(id: number | string): Observable<ContractTypeModel> {
    return this.apiHttp.getByIdFrom<ContractTypeModel>(
      'HCM',
      this.endpoint,
      id,
    );
  }

  create(type: Partial<ContractTypeModel>): Observable<ContractTypeModel> {
    return this.apiHttp.postTo<ContractTypeModel>('HCM', this.endpoint, type);
  }

  update(
    id: number | string,
    type: Partial<ContractTypeModel>,
  ): Observable<ContractTypeModel> {
    return this.apiHttp.putTo<ContractTypeModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      type,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
