import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { PersonDocumentApi } from '../api/person-document.api';
import { PersonDocumentModel } from '../models/person-document.model';
import { extractContent } from '@core/shared/utils/pagination.util';

@Injectable({
  providedIn: 'root',
})
export class PersonDocumentService {
  constructor(private personDocumentApi: PersonDocumentApi) {}

  getAll(params?: any): Observable<PersonDocumentModel[]> {
    return this.personDocumentApi.getAll(params);
  }

  getById(id: number | string): Observable<PersonDocumentModel> {
    return this.personDocumentApi.getById(id);
  }

  findByPersonId(
    personId: number | string,
  ): Observable<PersonDocumentModel | undefined> {
    return this.personDocumentApi.getAll().pipe(
      map((response) => {
        const personDocuments = extractContent<PersonDocumentModel>(response);
        return personDocuments.find((doc) => doc.personId === Number(personId));
      }),
    );
  }

  getByPersonId(personId: number | string): Observable<PersonDocumentModel[]> {
    return this.personDocumentApi.getByPersonId(personId);
  }

  create(pivot: Partial<PersonDocumentModel>): Observable<PersonDocumentModel> {
    return this.personDocumentApi.create(pivot);
  }

  update(
    id: number | string,
    pivot: Partial<PersonDocumentModel>,
  ): Observable<PersonDocumentModel> {
    return this.personDocumentApi.update(id, pivot);
  }

  delete(id: number | string): Observable<void> {
    return this.personDocumentApi.delete(id);
  }
}
