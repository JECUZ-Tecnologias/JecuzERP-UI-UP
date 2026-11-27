import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DocumentApi } from '../api/document.api';
import { DocumentModel } from '../models/document.model';

@Injectable({
  providedIn: 'root',
})
export class DocumentService {
  constructor(private documentApi: DocumentApi) {}

  getAll(params?: any): Observable<DocumentModel[]> {
    return this.documentApi.getAll(params);
  }

  getById(id: number | string): Observable<DocumentModel> {
    return this.documentApi.getById(id);
  }

  create(document: DocumentModel): Observable<DocumentModel> {
    return this.documentApi.create(document);
  }

  update(
    id: number | string,
    document: DocumentModel,
  ): Observable<DocumentModel> {
    return this.documentApi.update(id, document);
  }

  delete(id: number | string): Observable<void> {
    return this.documentApi.delete(id);
  }
}
