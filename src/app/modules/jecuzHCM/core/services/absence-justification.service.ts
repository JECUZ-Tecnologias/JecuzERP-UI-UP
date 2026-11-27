import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AbsenceJustificationApi } from '../api/absence-justification.api';
import { AbsenceJustificationModel } from '../models/absence-justification.model';

@Injectable({
  providedIn: 'root',
})
export class AbsenceJustificationService {
  constructor(private api: AbsenceJustificationApi) {}

  getAll(params?: any): Observable<AbsenceJustificationModel[]> {
    return this.api.getAll(params);
  }

  getById(id: number | string): Observable<AbsenceJustificationModel> {
    return this.api.getById(id);
  }

  create(
    data: AbsenceJustificationModel,
  ): Observable<AbsenceJustificationModel> {
    if (data.motive) data.motive = data.motive.trim();
    return this.api.create(data);
  }

  update(
    id: number | string,
    data: AbsenceJustificationModel,
  ): Observable<AbsenceJustificationModel> {
    if (data.motive) data.motive = data.motive.trim();
    return this.api.update(id, data);
  }

  delete(id: number | string): Observable<void> {
    return this.api.delete(id);
  }
}
