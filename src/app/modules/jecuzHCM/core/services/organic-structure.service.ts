import { Injectable } from '@angular/core';
import { Observable, of, tap, map, catchError, throwError } from 'rxjs';
import { OrganicStructureApi } from '../api/organic-structure.api';
import { Department } from '../models';

@Injectable({
  providedIn: 'root',
})
export class OrganicStructureService {
  private cache: Department[] | null = null;

  constructor(private organicStructureApi: OrganicStructureApi) {}

  getAll(params?: any): Observable<Department[]> {
    if (this.cache && !params) {
      return of(this.cache);
    }

    return this.organicStructureApi.getAll(params).pipe(
      map((res: any) => {
        // Normalização flexível
        const list = Array.isArray(res) ? res : res?.data || res?.content || [];
        return list as Department[];
      }),
      tap((data) => {
        if (!params) this.cache = data;
      }),
      catchError((err) => {
        console.error('Erro ao buscar estruturas:', err);
        return throwError(() => err);
      }),
    );
  }

  // Ajustado para normalizar também o retorno individual
  getById(id: number | string): Observable<Department> {
    return this.organicStructureApi.getById(id);
  }

  create(department: Partial<Department>): Observable<Department> {
    return this.organicStructureApi
      .create(department)
      .pipe(tap(() => (this.cache = null)));
  }

  update(id: number | string, department: Department): Observable<Department> {
    return this.organicStructureApi
      .update(id, department)
      .pipe(tap(() => (this.cache = null)));
  }

  delete(id: number | string): Observable<void> {
    return this.organicStructureApi
      .delete(id)
      .pipe(tap(() => (this.cache = null)));
  }
}
