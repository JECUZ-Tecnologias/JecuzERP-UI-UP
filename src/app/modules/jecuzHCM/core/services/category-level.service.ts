import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CategoryLevelApi } from '../api/category-level-api'; 
import { CategoryLevelModel } from '../models/category-level.model';

@Injectable({
  providedIn: 'root'
})
export class CategoryLevelService {

  constructor(private typesApi: CategoryLevelApi) {}

  getAll(params?: any): Observable<CategoryLevelModel[]> {
    return this.typesApi.getAll(params);
  }

  getById(id: number | string): Observable<CategoryLevelModel> {
    return this.typesApi.getById(id);
  }

  create(level: CategoryLevelModel): Observable<CategoryLevelModel> {
    if (level.code) level.code = level.code.toUpperCase().trim();
    return this.typesApi.create(level);
  }

  update(id: number | string, level: CategoryLevelModel): Observable<CategoryLevelModel> {
    if (level.code) level.code = level.code.toUpperCase().trim();
    return this.typesApi.update(id, level);
  }

  delete(id: number | string): Observable<void> {
    return this.typesApi.delete(id);
  }
}