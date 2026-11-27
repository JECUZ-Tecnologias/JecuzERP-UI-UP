import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { AcademicInstitutionModel } from '../models/academic-institution.model';

@Injectable({
  providedIn: 'root',
})
export class AcademicInstitutionApi {
  private readonly endpoint = 'academicinstitution';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<AcademicInstitutionModel[]> {
    return this.apiHttp.getFrom<AcademicInstitutionModel>(
      'HCM',
      this.endpoint,
      options,
    );
  }

  getById(id: number | string): Observable<AcademicInstitutionModel> {
    return this.apiHttp.getByIdFrom<AcademicInstitutionModel>(
      'HCM',
      this.endpoint,
      id,
    );
  }

  create(
    institution: Partial<AcademicInstitutionModel>,
  ): Observable<AcademicInstitutionModel> {
    return this.apiHttp.postTo<AcademicInstitutionModel>(
      'HCM',
      this.endpoint,
      institution,
    );
  }

  update(
    id: number | string,
    institution: Partial<AcademicInstitutionModel>,
  ): Observable<AcademicInstitutionModel> {
    return this.apiHttp.putTo<AcademicInstitutionModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      institution,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
