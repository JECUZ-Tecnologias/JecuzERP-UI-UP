import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { OvertimeApi } from '../api/overtime.api';
import { OvertimeModel } from '../models/overtime.model';

@Injectable({
  providedIn: 'root',
})
export class OvertimeService {
  constructor(private overtimeApi: OvertimeApi) {}

  getAll(params?: any): Observable<OvertimeModel[]> {
    return this.overtimeApi.getAll(params);
  }

  getById(id: number | string): Observable<OvertimeModel> {
    return this.overtimeApi.getById(id);
  }

  create(overtime: OvertimeModel): Observable<OvertimeModel> {
    if (overtime.remarks) overtime.remarks = overtime.remarks.trim();
    return this.overtimeApi.create(overtime);
  }

  update(
    id: number | string,
    overtime: OvertimeModel,
  ): Observable<OvertimeModel> {
    if (overtime.remarks) overtime.remarks = overtime.remarks.trim();
    return this.overtimeApi.update(id, overtime);
  }

  delete(id: number | string): Observable<void> {
    return this.overtimeApi.delete(id);
  }
}
