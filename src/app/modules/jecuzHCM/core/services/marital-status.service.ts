import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { MaritalStatusApi } from '../api/marital-status-api'; 
import { MaritalStatusModel } from '../models/marital-status.model';

@Injectable({
  providedIn: 'root'
})
export class MaritalStatusService {

  constructor(private typesApi: MaritalStatusApi) {}

  getAll(params?: any): Observable<MaritalStatusModel[]> {
    return this.typesApi.getAll(params);
  }

  getById(id: number | string): Observable<MaritalStatusModel> {
    return this.typesApi.getById(id);
  }

  create(status: MaritalStatusModel): Observable<MaritalStatusModel> {
    if (status.code) status.code = status.code.toUpperCase().trim();
    return this.typesApi.create(status);
  }

  update(id: number | string, status: MaritalStatusModel): Observable<MaritalStatusModel> {
    if (status.code) status.code = status.code.toUpperCase().trim();
    return this.typesApi.update(id, status);
  }

  delete(id: number | string): Observable<void> {
    return this.typesApi.delete(id);
  }
}