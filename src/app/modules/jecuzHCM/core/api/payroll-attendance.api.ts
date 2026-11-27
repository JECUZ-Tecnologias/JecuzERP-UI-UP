import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { PayrollAttendanceModel } from '@core/models/payroll-attendance.model';

@Injectable({
  providedIn: 'root',
})
export class PayrollAttendanceApi {
  private readonly endpoint = 'payrollattendance';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<PayrollAttendanceModel[]> {
    return this.apiHttp.getFrom<PayrollAttendanceModel>(
      'HCM',
      this.endpoint,
      options,
    );
  }

  getById(id: number | string): Observable<PayrollAttendanceModel> {
    return this.apiHttp.getByIdFrom<PayrollAttendanceModel>(
      'HCM',
      this.endpoint,
      id,
    );
  }

  create(
    data: Partial<PayrollAttendanceModel>,
  ): Observable<PayrollAttendanceModel> {
    return this.apiHttp.postTo<PayrollAttendanceModel>(
      'HCM',
      this.endpoint,
      data,
    );
  }

  update(
    id: number | string,
    data: Partial<PayrollAttendanceModel>,
  ): Observable<PayrollAttendanceModel> {
    return this.apiHttp.putTo<PayrollAttendanceModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      data,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
