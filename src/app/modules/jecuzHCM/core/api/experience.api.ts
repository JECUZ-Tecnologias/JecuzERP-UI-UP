import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';

import { UpdateExperienceDto } from '@core/dto/experience/update-experience.dto';
import { ExperienceModel } from '../models/experience.model';

@Injectable({
  providedIn: 'root',
})
export class ExperienceApi {
  private readonly endpoint = 'experience';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<ExperienceModel[]> {
    return this.apiHttp.getFrom<ExperienceModel>('HCM', this.endpoint, options);
  }

  getById(id: number | string): Observable<ExperienceModel> {
    return this.apiHttp.getByIdFrom<ExperienceModel>('HCM', this.endpoint, id);
  }

  create(experience: Partial<ExperienceModel>): Observable<ExperienceModel> {
    return this.apiHttp.postTo<ExperienceModel>(
      'HCM',
      this.endpoint,
      experience,
    );
  }

  update(
    id: number | string,
    experience: Partial<UpdateExperienceDto>,
  ): Observable<UpdateExperienceDto> {
    return this.apiHttp.putTo<UpdateExperienceDto>(
      'HCM',
      `${this.endpoint}/${id}`,
      experience,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
