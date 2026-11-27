import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { StatusTypeApi } from '../api/status-type.api'; 
import { StatusTypeModel } from '../models/status-type.model';

@Injectable({
  providedIn: 'root'
})
export class StatusTypeService {

  constructor(private statusTypeApi: StatusTypeApi) {}

  getAll(params?: any): Observable<StatusTypeModel[]> {
    return this.statusTypeApi.getAll(params);
  }

  getById(id: number | string): Observable<StatusTypeModel> {
    return this.statusTypeApi.getById(id);
  }

  create(statusType: StatusTypeModel): Observable<StatusTypeModel> {
    return this.statusTypeApi.create(statusType);
  }

  update(id: number | string, statusType: StatusTypeModel): Observable<StatusTypeModel> {
    return this.statusTypeApi.update(id, statusType);
  }

  delete(id: number | string): Observable<void> {
    return this.statusTypeApi.delete(id);
  }
}