import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { VacationApi } from '../api/vacation.api';
import { VacationModel } from '../models/vacation.model';

@Injectable({
  providedIn: 'root',
})
export class VacationService {
  constructor(private vacationApi: VacationApi) {}

  getAll(params?: any): Observable<VacationModel[]> {
    return this.vacationApi.getAll(params);
  }

  getById(id: number | string): Observable<VacationModel> {
    return this.vacationApi.getById(id);
  }

  create(vacation: VacationModel): Observable<VacationModel> {
    return this.vacationApi.create(vacation);
  }

  update(
    id: number | string,
    vacation: VacationModel,
  ): Observable<VacationModel> {
    return this.vacationApi.update(id, vacation);
  }

  delete(id: number | string): Observable<void> {
    return this.vacationApi.delete(id);
  }
}
