import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PersonApi } from '../api/person.api';
import { PersonModel } from '../models/person.model';

@Injectable({
  providedIn: 'root',
})
export class PersonService {
  constructor(private personApi: PersonApi) {}

  getAll(params?: any): Observable<any> {
    return this.personApi.getAll(params);
  }

  getById(id: number | string): Observable<any> {
    return this.personApi.getById(id);
  }

  create(person: Partial<PersonModel>): Observable<any> {
    return this.personApi.create(person);
  }

  update(id: number | string, person: Partial<PersonModel>): Observable<any> {
    return this.personApi.update(id, person);
  }

  delete(id: number | string): Observable<any> {
    return this.personApi.delete(id);
  }
}
