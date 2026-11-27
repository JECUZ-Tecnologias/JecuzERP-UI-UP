import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DependentApi } from '../api/dependent.api';
import { DependentModel } from '../models/dependent.model';

@Injectable({ providedIn: 'root' })
export class DependentService {
  constructor(private api: DependentApi) {}

  getByEmployee(employeeId: number | string): Observable<DependentModel[]> {
    return this.api.getByEmployeeId(employeeId);
  }

  save(data: Partial<DependentModel>): Observable<DependentModel> {
    return data.id ? this.api.update(data.id, data) : this.api.create(data);
  }

  delete(id: number | string): Observable<void> {
    return this.api.delete(id);
  }
}