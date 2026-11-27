import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AcademicLevelApi } from '../api/academic-level-api';
import { AcademicLevelModel } from '../models/academic-level.model';

@Injectable({
  providedIn: 'root'
})
export class AcademicLevelService {

  constructor(private typesApi: AcademicLevelApi) {}

  getAll(params?: any): Observable<AcademicLevelModel[]> {
    return this.typesApi.getAll(params);
  }

  getById(id: number | string): Observable<AcademicLevelModel> {
    return this.typesApi.getById(id);
  }

  create(level: AcademicLevelModel): Observable<AcademicLevelModel> {
    if (level.code) level.code = level.code.toUpperCase().trim();
    return this.typesApi.create(level);
  }

  update(id: number | string, level: AcademicLevelModel): Observable<AcademicLevelModel> {
    if (level.code) level.code = level.code.toUpperCase().trim();
    return this.typesApi.update(id, level);
  }

  delete(id: number | string): Observable<void> {
    return this.typesApi.delete(id);
  }
}