import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CategoryLevelParamApi } from '../api/category-level-param-api'; 
import { CategoryLevelParamModel } from '../models/category-level-param.model';

@Injectable({
  providedIn: 'root'
})
export class CategoryLevelParamService {

  constructor(private typesApi: CategoryLevelParamApi) {}

  getAll(params?: any): Observable<CategoryLevelParamModel[]> {
    return this.typesApi.getAll(params);
  }

  getById(id: number | string): Observable<CategoryLevelParamModel> {
    return this.typesApi.getById(id);
  }

  create(param: CategoryLevelParamModel): Observable<CategoryLevelParamModel> {
    return this.typesApi.create(param);
  }

  update(id: number | string, param: CategoryLevelParamModel): Observable<CategoryLevelParamModel> {
    return this.typesApi.update(id, param);
  }

  delete(id: number | string): Observable<void> {
    return this.typesApi.delete(id);
  }
}