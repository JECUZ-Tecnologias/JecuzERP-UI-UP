import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AcademicInstitutionApi } from '../api/academic-institution.api';

@Injectable({
  providedIn: 'root',
})
export class AcademicInstitutionService {
  constructor(private typesApi: AcademicInstitutionApi) {}

  getAll(params?: any): Observable<any[]> {
    return this.typesApi.getAll(params);
  }

  getById(id: number | string): Observable<any> {
    return this.typesApi.getById(id);
  }

  create(institution: any): Observable<any> {
    if (institution.code) {
      institution.code = institution.code.toUpperCase().trim();
    }
    return this.typesApi.create(institution);
  }

  update(id: number | string, institution: any): Observable<any> {
    if (institution.code) {
      institution.code = institution.code.toUpperCase().trim();
    }
    return this.typesApi.update(id, institution);
  }

  delete(id: number | string): Observable<void> {
    return this.typesApi.delete(id);
  }
}
