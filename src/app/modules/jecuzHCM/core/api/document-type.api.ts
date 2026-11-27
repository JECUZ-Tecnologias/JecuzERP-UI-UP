import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { DocumentTypeModel } from '../models/document-type.model';

@Injectable({
  providedIn: 'root',
})
export class DocumentTypeApi {
  private readonly endpoint = 'documenttype';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<DocumentTypeModel[]> {
    return this.apiHttp.getFrom<DocumentTypeModel>(
      'HCM',
      this.endpoint,
      options,
    );
  }

  getById(id: number | string): Observable<DocumentTypeModel> {
    return this.apiHttp.getByIdFrom<DocumentTypeModel>(
      'HCM',
      this.endpoint,
      id,
    );
  }

  create(type: Partial<DocumentTypeModel>): Observable<DocumentTypeModel> {
    return this.apiHttp.postTo<DocumentTypeModel>('HCM', this.endpoint, type);
  }

  update(
    id: number | string,
    type: Partial<DocumentTypeModel>,
  ): Observable<DocumentTypeModel> {
    return this.apiHttp.putTo<DocumentTypeModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      type,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
