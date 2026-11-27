import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { OvertimeTypeApi } from '../api/overtime-type.api';
import { OvertimeTypeModel } from '../models/overtime-type.model';

@Injectable({
  providedIn: 'root',
})
export class OvertimeTypeService {
  constructor(private overtimeTypeApi: OvertimeTypeApi) {}

  getAll(params?: any): Observable<OvertimeTypeModel[]> {
    return this.overtimeTypeApi.getAll(params);
  }

  getById(id: number | string): Observable<OvertimeTypeModel> {
    return this.overtimeTypeApi.getById(id);
  }

  create(overtimeType: OvertimeTypeModel): Observable<OvertimeTypeModel> {
    if (overtimeType.code)
      overtimeType.code = overtimeType.code.toUpperCase().trim();
    return this.overtimeTypeApi.create(overtimeType);
  }

  update(
    id: number | string,
    overtimeType: OvertimeTypeModel,
  ): Observable<OvertimeTypeModel> {
    if (overtimeType.code)
      overtimeType.code = overtimeType.code.toUpperCase().trim();
    return this.overtimeTypeApi.update(id, overtimeType);
  }

  delete(id: number | string): Observable<void> {
    return this.overtimeTypeApi.delete(id);
  }
}
