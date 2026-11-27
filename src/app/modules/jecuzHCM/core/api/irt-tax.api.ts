import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { IrtTaxModel } from '../models/irt-tax.model';

@Injectable({
  providedIn: 'root',
})
export class IrtTaxApi {
  private readonly endpoint = 'irttax';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<IrtTaxModel[]> {
    return this.apiHttp.getFrom<IrtTaxModel>('HCM', this.endpoint, options);
  }

  getById(id: number | string): Observable<IrtTaxModel> {
    return this.apiHttp.getByIdFrom<IrtTaxModel>('HCM', this.endpoint, id);
  }

  create(data: Partial<IrtTaxModel>): Observable<IrtTaxModel> {
    return this.apiHttp.postTo<IrtTaxModel>('HCM', this.endpoint, data);
  }

  update(
    id: number | string,
    data: Partial<IrtTaxModel>,
  ): Observable<IrtTaxModel> {
    return this.apiHttp.putTo<IrtTaxModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      data,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
