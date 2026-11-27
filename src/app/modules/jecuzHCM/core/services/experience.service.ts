import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ExperienceApi } from '../api/experience.api';
import { ExperienceModel } from '../models/experience.model';
import { UpdateExperienceDto } from '@core/dto/experience/update-experience.dto';
import { extractContent } from '@core/shared/utils/pagination.util';

@Injectable({
  providedIn: 'root',
})
export class ExperienceService {
  constructor(private experienceApi: ExperienceApi) {}

  getAll(params?: any): Observable<ExperienceModel[]> {
    return this.experienceApi.getAll(params);
  }

  getById(id: number | string): Observable<ExperienceModel> {
    return this.experienceApi.getById(id);
  }

  // Buscar experiências por personId (usando getAll com filtro)
  findByPersonId(personId: number | string): Observable<ExperienceModel[]> {
    return this.experienceApi.getAll().pipe(
      map((response) => {
        const experiences = extractContent<ExperienceModel>(response);
        return experiences.filter((exp) => exp.personId === Number(personId));
      }),
    );
  }

  create(experience: Partial<ExperienceModel>): Observable<ExperienceModel> {
    return this.experienceApi.create(experience);
  }

  update(
    id: number | string,
    experience: Partial<UpdateExperienceDto>,
  ): Observable<UpdateExperienceDto> {
    return this.experienceApi.update(id, experience);
  }

  delete(id: number | string): Observable<void> {
    return this.experienceApi.delete(id);
  }
}
