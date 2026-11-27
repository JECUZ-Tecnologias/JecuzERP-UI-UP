import { Injectable } from '@angular/core';
import { PayrollApi } from '../api/payroll.api';
import { PayrollModel } from '../models/payroll.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PayrollService {
  constructor(private api: PayrollApi) {}

  payroll(data: Partial<PayrollModel>): Observable<PayrollModel> {
    return this.api.process(data);
  }

  update(
    id: number | string,
    data: Partial<PayrollModel>,
  ): Observable<PayrollModel> {
    return this.api.update(id, data);
  }

  delete(id: number | string): Observable<void> {
    return this.api.delete(id);
  }

  getById(id: string | number): Observable<PayrollModel> {
    return this.api.getById(id);
  }

  getAll(params?: any): Observable<PayrollModel[]> {
    return this.api.getHistory();
  }
}
