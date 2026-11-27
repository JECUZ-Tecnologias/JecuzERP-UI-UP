import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { CategoryModel } from '../models/category.model';

@Injectable({
  providedIn: 'root',
})
export class CategoryApi {
  private readonly endpoint = 'category';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<CategoryModel[]> {
    return this.apiHttp.getFrom<CategoryModel>('HCM', this.endpoint, options);
  }

  getById(id: number | string): Observable<CategoryModel> {
    return this.apiHttp.getByIdFrom<CategoryModel>('HCM', this.endpoint, id);
  }

  create(category: Partial<CategoryModel>): Observable<CategoryModel> {
    return this.apiHttp.postTo<CategoryModel>('HCM', this.endpoint, category);
  }

  update(
    id: number | string,
    category: Partial<CategoryModel>,
  ): Observable<CategoryModel> {
    return this.apiHttp.putTo<CategoryModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      category,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
