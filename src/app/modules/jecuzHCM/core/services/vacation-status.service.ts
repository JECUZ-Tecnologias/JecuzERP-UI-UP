import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { VacationStatusApi } from '../api/vacation-status.api';
import { VacationStatusModel } from '../models/vacation-status.model';

@Injectable({
  providedIn: 'root',
})
export class VacationStatusService {
  constructor(private vacationStatusApi: VacationStatusApi) {}

  getAll(params?: any): Observable<VacationStatusModel[]> {
    return this.vacationStatusApi.getAll(params);
  }

  getById(id: number | string): Observable<VacationStatusModel> {
    return this.vacationStatusApi.getById(id);
  }

  create(vacationStatus: VacationStatusModel): Observable<VacationStatusModel> {
    if (vacationStatus.code)
      vacationStatus.code = vacationStatus.code.toUpperCase().trim();
    return this.vacationStatusApi.create(vacationStatus);
  }

  update(
    id: number | string,
    vacationStatus: VacationStatusModel,
  ): Observable<VacationStatusModel> {
    if (vacationStatus.code)
      vacationStatus.code = vacationStatus.code.toUpperCase().trim();
    return this.vacationStatusApi.update(id, vacationStatus);
  }

  delete(id: number | string): Observable<void> {
    return this.vacationStatusApi.delete(id);
  }
}
