import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { CategoryLevelModel } from '../models/category-level.model';

@Injectable({
  providedIn: 'root',
})
export class CategoryLevelApi {
  private readonly endpoint = 'categorylevel';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<CategoryLevelModel[]> {
    return this.apiHttp.getFrom<CategoryLevelModel>(
      'HCM',
      this.endpoint,
      options,
    );
  }

  getById(id: number | string): Observable<CategoryLevelModel> {
    return this.apiHttp.getByIdFrom<CategoryLevelModel>(
      'HCM',
      this.endpoint,
      id,
    );
  }

  create(level: Partial<CategoryLevelModel>): Observable<CategoryLevelModel> {
    return this.apiHttp.postTo<CategoryLevelModel>('HCM', this.endpoint, level);
  }

  update(
    id: number | string,
    level: Partial<CategoryLevelModel>,
  ): Observable<CategoryLevelModel> {
    return this.apiHttp.putTo<CategoryLevelModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      level,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
