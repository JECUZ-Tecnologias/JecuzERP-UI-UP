import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CategoryApi } from '../api/category-api'; 
import { CategoryModel } from '../models/category.model';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  constructor(private typesApi: CategoryApi) {}

  getAll(params?: any): Observable<CategoryModel[]> {
    return this.typesApi.getAll(params);
  }

  getById(id: number | string): Observable<CategoryModel> {
    return this.typesApi.getById(id);
  }

  create(category: CategoryModel): Observable<CategoryModel> {
    if (category.code) category.code = category.code.toUpperCase().trim();
    return this.typesApi.create(category);
  }

  update(id: number | string, category: CategoryModel): Observable<CategoryModel> {
    if (category.code) category.code = category.code.toUpperCase().trim();
    return this.typesApi.update(id, category);
  }

  delete(id: number | string): Observable<void> {
    return this.typesApi.delete(id);
  }
}