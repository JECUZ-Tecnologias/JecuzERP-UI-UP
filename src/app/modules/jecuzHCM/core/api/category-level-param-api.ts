import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { CategoryLevelParamModel } from '../models/category-level-param.model';

@Injectable({
  providedIn: 'root',
})
export class CategoryLevelParamApi {
  private readonly endpoint = 'categorylevelparam';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<CategoryLevelParamModel[]> {
    return this.apiHttp.getFrom<CategoryLevelParamModel>(
      'HCM',
      this.endpoint,
      options,
    );
  }

  getById(id: number | string): Observable<CategoryLevelParamModel> {
    return this.apiHttp.getByIdFrom<CategoryLevelParamModel>(
      'HCM',
      this.endpoint,
      id,
    );
  }

  create(
    param: Partial<CategoryLevelParamModel>,
  ): Observable<CategoryLevelParamModel> {
    return this.apiHttp.postTo<CategoryLevelParamModel>(
      'HCM',
      this.endpoint,
      param,
    );
  }

  update(
    id: number | string,
    param: Partial<CategoryLevelParamModel>,
  ): Observable<CategoryLevelParamModel> {
    return this.apiHttp.putTo<CategoryLevelParamModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      param,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
