import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DocumentTypeApi } from '../api/document-type.api';
import { DocumentTypeModel } from '../models/document-type.model';

@Injectable({
  providedIn: 'root'
})
export class DocumentTypeService {

  constructor(private typesApi: DocumentTypeApi) {}

  getAll(params?: any): Observable<DocumentTypeModel[]> {
    return this.typesApi.getAll(params);
  }

  getById(id: number | string): Observable<DocumentTypeModel> {
    return this.typesApi.getById(id); 
  }

  create(type: Partial<DocumentTypeModel>): Observable<DocumentTypeModel> {
    return this.typesApi.create(type); 
  }

  update(id: number | string, type: Partial<DocumentTypeModel>): Observable<DocumentTypeModel> {
    return this.typesApi.update(id, type);
  }

  delete(id: number | string): Observable<void> {
    return this.typesApi.delete(id);
  }
}