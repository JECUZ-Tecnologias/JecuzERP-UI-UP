import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PayrollAttendanceApi } from '../api/payroll-attendance.api';
import { PayrollAttendanceModel } from '@core/models/payroll-attendance.model';
@Injectable({
  providedIn: 'root',
})
export class PayrollAttendanceService {
  constructor(private attendanceApi: PayrollAttendanceApi) {}

  getAll(params?: any): Observable<PayrollAttendanceModel[]> {
    return this.attendanceApi.getAll(params);
  }

  getById(id: number | string): Observable<PayrollAttendanceModel> {
    return this.attendanceApi.getById(id);
  }

  create(data: PayrollAttendanceModel): Observable<PayrollAttendanceModel> {
    return this.attendanceApi.create(data);
  }

  update(
    id: number | string,
    data: PayrollAttendanceModel,
  ): Observable<PayrollAttendanceModel> {
    if (data.observation) data.observation = data.observation.trim();
    return this.attendanceApi.update(id, data);
  }

  delete(id: number | string): Observable<void> {
    return this.attendanceApi.delete(id);
  }
}
