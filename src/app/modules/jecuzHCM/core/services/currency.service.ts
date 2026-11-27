import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { CurrencyApi } from '../api/currency.api';
import { CurrencyModel } from '../models/currency.model';

@Injectable({ providedIn: 'root' })
export class CurrencyService {
  private cache: CurrencyModel[] = [];

  constructor(private currencyApi: CurrencyApi) {}

  getAll(params?: any): Observable<CurrencyModel[]> {
    if (params) return this.currencyApi.getAll(params);

    if (this.cache.length > 0) return of(this.cache);

    return this.currencyApi.getAll().pipe(tap((data) => (this.cache = data)));
  }

  save(currency: Partial<CurrencyModel>): Observable<CurrencyModel> {
    this.cache = [];
    return currency.id
      ? this.currencyApi.update(currency.id, currency)
      : this.currencyApi.create(currency);
  }

  delete(id: number | string): Observable<void> {
    this.cache = [];
    return this.currencyApi.delete(id);
  }
}
