import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { AcademicLevelModel } from '../models/academic-level.model';

@Injectable({
  providedIn: 'root',
})
export class AcademicLevelApi {
  private readonly endpoint = 'academiclevel';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<AcademicLevelModel[]> {
    return this.apiHttp.getFrom<AcademicLevelModel>(
      'HCM',
      this.endpoint,
      options,
    );
  }

  getById(id: number | string): Observable<AcademicLevelModel> {
    return this.apiHttp.getByIdFrom<AcademicLevelModel>(
      'HCM',
      this.endpoint,
      id,
    );
  }

  create(level: Partial<AcademicLevelModel>): Observable<AcademicLevelModel> {
    return this.apiHttp.postTo<AcademicLevelModel>('HCM', this.endpoint, level);
  }

  update(
    id: number | string,
    level: Partial<AcademicLevelModel>,
  ): Observable<AcademicLevelModel> {
    return this.apiHttp.putTo<AcademicLevelModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      level,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
