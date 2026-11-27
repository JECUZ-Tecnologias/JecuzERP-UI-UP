import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { CountryApi } from '../api/country.api';
import { CountryModel } from '../models/country.model';

@Injectable({ providedIn: 'root' })
export class CountryService {
  private cache: CountryModel[] = [];

  constructor(private countryApi: CountryApi) {}

  getAll(): Observable<CountryModel[]> {
    if (this.cache.length > 0) return of(this.cache);
    
    return this.countryApi.getAll().pipe(
      tap(data => this.cache = data)
    );
  }

  getById(id: number | string): Observable<CountryModel | undefined> {
    const cached = this.cache.find(c => c.id == id);
    return cached ? of(cached) : this.countryApi.getById(id);
  }
}