import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { DependentTypeApi } from '../api/dependent-type.api';
import { DependentTypeModel } from '../models/dependent-type.model';

@Injectable({ providedIn: 'root' })
export class DependentTypeService {
  private cache: DependentTypeModel[] = [];

  constructor(private api: DependentTypeApi) {}

  getAll(): Observable<DependentTypeModel[]> {
    if (this.cache.length > 0) return of(this.cache);
    return this.api.getAll().pipe(tap(data => this.cache = data));
  }

  save(data: Partial<DependentTypeModel>): Observable<DependentTypeModel> {
    return data.id ? this.api.update(data.id, data) : this.api.create(data);
  }

  delete(id: number | string): Observable<void> {
    return this.api.delete(id);
  }
}