import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { CityApi } from '../api/city.api';
import { CityModel } from '../models/city.model';

@Injectable({ providedIn: 'root' })
export class CityService {
  private cache: CityModel[] = [];

  constructor(private cityApi: CityApi) {}

  getAll(params?: any): Observable<CityModel[]> {
    // Se houver filtros, evitamos o cache para garantir precisão
    if (params) return this.cityApi.getAll(params);
    
    if (this.cache.length > 0) return of(this.cache);
    
    return this.cityApi.getAll().pipe(
      tap(data => this.cache = data)
    );
  }

  save(city: Partial<CityModel>): Observable<CityModel> {
    return city.id ? this.cityApi.update(city.id, city) : this.cityApi.create(city);
  }

  delete(id: number | string): Observable<void> {
    return this.cityApi.delete(id);
  }
}