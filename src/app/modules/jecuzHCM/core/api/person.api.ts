import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { HttpOptions } from '../../../../core/api/http/http-service.base';
import { PersonModel } from '../models/person.model';

@Injectable({
  providedIn: 'root',
})
export class PersonApi {
  private readonly endpoint = 'person';

  constructor(private readonly apiHttp: ApiHttpService) {}

  getAll(options?: HttpOptions): Observable<PersonModel[]> {
    return this.apiHttp.getFrom<PersonModel>('HCM', this.endpoint, options);
  }

  getById(id: number | string): Observable<PersonModel> {
    return this.apiHttp.getByIdFrom<PersonModel>('HCM', this.endpoint, id);
  }

  create(person: Partial<PersonModel>): Observable<PersonModel> {
    return this.apiHttp.postTo<PersonModel>('HCM', this.endpoint, person);
  }

  update(
    id: number | string,
    person: Partial<PersonModel>,
  ): Observable<PersonModel> {
    return this.apiHttp.putTo<PersonModel>(
      'HCM',
      `${this.endpoint}/${id}`,
      person,
    );
  }

  delete(id: number | string): Observable<void> {
    return this.apiHttp.deleteFrom<void>('HCM', `${this.endpoint}/${id}`);
  }
}
