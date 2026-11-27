import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { PersonDocumentModel } from '../models/person-document.model';

@Injectable({
  providedIn: 'root',
})
export class PersonDocumentApi {
  private readonly endpoint = 'persondocument';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<PersonDocumentModel[]> {
    return this.apiHttp.getFrom<PersonDocumentModel>(
      'HCM',
      this.endpoint,
      options,
    );
  }

  getById(id: number | string): Observable<PersonDocumentModel> {
    return this.apiHttp.getByIdFrom<PersonDocumentModel>(
      'HCM',
      this.endpoint,
      id,
    );
  }

  getByPersonId(personId: number | string): Observable<PersonDocumentModel[]> {
    return this.apiHttp.getFrom<PersonDocumentModel>(
      'HCM',
      `${this.endpoint}/person/${personId}`,
    );
  }

  create(pivot: Partial<PersonDocumentModel>): Observable<PersonDocumentModel> {
    return this.apiHttp.postTo<PersonDocumentModel>(
      'HCM',
      this.endpoint,
      pivot,
    );
  }

  update(
    id: number | string,
    pivot: Partial<PersonDocumentModel>,
  ): Observable<PersonDocumentModel> {
    return this.apiHttp.putTo<PersonDocumentModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      pivot,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
