import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { OrganicStructureType } from '../models/organic-structure-type.model';

@Injectable({
  providedIn: 'root',
})
export class OrganicStructureTypesApi {
  private readonly endpoint = 'branchtype';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<OrganicStructureType[]> {
    return this.apiHttp.getFrom<OrganicStructureType>(
      'HCM',
      this.endpoint,
      options,
    );
  }

  getById(id: number | string): Observable<OrganicStructureType> {
    return this.apiHttp.getByIdFrom<OrganicStructureType>(
      'HCM',
      this.endpoint,
      id,
    );
  }

  create(
    type: Partial<OrganicStructureType>,
  ): Observable<OrganicStructureType> {
    return this.apiHttp.postTo<OrganicStructureType>(
      'HCM',
      this.endpoint,
      type,
    );
  }

  update(
    id: number | string,
    type: Partial<OrganicStructureType>,
  ): Observable<OrganicStructureType> {
    return this.apiHttp.putTo<OrganicStructureType>(
      'HCM',
      `${this.endpoint}/${id}`,
      type,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
