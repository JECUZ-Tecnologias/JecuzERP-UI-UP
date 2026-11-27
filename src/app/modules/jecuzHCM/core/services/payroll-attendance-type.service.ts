import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PayrollAttendanceTypeApi } from '../api/payroll-attendance-type.api';
import { PayrollAttendanceTypeModel } from '@core/models/payroll-attendance-type.model';

@Injectable({
  providedIn: 'root',
})
export class PayrollAttendanceTypeService {
  constructor(private typesApi: PayrollAttendanceTypeApi) {}

  getAll(params?: any): Observable<PayrollAttendanceTypeModel[]> {
    return this.typesApi.getAll(params);
  }

  getById(id: number | string): Observable<PayrollAttendanceTypeModel> {
    return this.typesApi.getById(id);
  }

  create(
    type: PayrollAttendanceTypeModel,
  ): Observable<PayrollAttendanceTypeModel> {
    // Aplica a mesma sanitização de dados do padrão original
    if (type.code) {
      type.code = type.code.toUpperCase().trim();
    }
    return this.typesApi.create(type);
  }

  update(
    id: number | string,
    type: PayrollAttendanceTypeModel,
  ): Observable<PayrollAttendanceTypeModel> {
    // Aplica a mesma sanitização de dados do padrão original
    if (type.code) {
      type.code = type.code.toUpperCase().trim();
    }
    return this.typesApi.update(id, type);
  }

  delete(id: number | string): Observable<void> {
    return this.typesApi.delete(id);
  }
}
