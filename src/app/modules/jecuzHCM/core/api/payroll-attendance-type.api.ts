import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { PayrollAttendanceTypeModel } from '@core/models/payroll-attendance-type.model';

@Injectable({
  providedIn: 'root',
})
export class PayrollAttendanceTypeApi {
  private readonly endpoint = 'payrollattendancetype';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<PayrollAttendanceTypeModel[]> {
    return this.apiHttp.getFrom<PayrollAttendanceTypeModel>(
      'HCM',
      this.endpoint,
      options,
    );
  }

  getById(id: number | string): Observable<PayrollAttendanceTypeModel> {
    return this.apiHttp.getByIdFrom<PayrollAttendanceTypeModel>(
      'HCM',
      this.endpoint,
      id,
    );
  }

  create(
    type: Partial<PayrollAttendanceTypeModel>,
  ): Observable<PayrollAttendanceTypeModel> {
    return this.apiHttp.postTo<PayrollAttendanceTypeModel>(
      'HCM',
      this.endpoint,
      type,
    );
  }

  update(
    id: number | string,
    type: Partial<PayrollAttendanceTypeModel>,
  ): Observable<PayrollAttendanceTypeModel> {
    return this.apiHttp.putTo<PayrollAttendanceTypeModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      type,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
