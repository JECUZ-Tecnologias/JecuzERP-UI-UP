import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { DocumentModel } from '../models/document.model';

@Injectable({
  providedIn: 'root',
})
export class DocumentApi {
  private readonly endpoint = 'document';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<DocumentModel[]> {
    return this.apiHttp.getFrom<DocumentModel>('HCM', this.endpoint, options);
  }

  getById(id: number | string): Observable<DocumentModel> {
    return this.apiHttp.getByIdFrom<DocumentModel>('HCM', this.endpoint, id);
  }

  create(document: DocumentModel): Observable<DocumentModel> {
    return this.apiHttp.postTo<DocumentModel>('HCM', this.endpoint, document);
  }

  update(
    id: number | string,
    document: DocumentModel,
  ): Observable<DocumentModel> {
    return this.apiHttp.putTo<DocumentModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      document,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
