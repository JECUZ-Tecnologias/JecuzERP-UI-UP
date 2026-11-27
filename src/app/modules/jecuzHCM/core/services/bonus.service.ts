import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BonusApi } from '../api/bonus.api';
import { BonusModel } from '../models/bonus.model';

@Injectable({
  providedIn: 'root',
})
export class BonusService {
  constructor(private bonusApi: BonusApi) {}

  getAll(params?: any): Observable<BonusModel[]> {
    return this.bonusApi.getAll(params);
  }

  getById(id: number | string): Observable<BonusModel> {
    return this.bonusApi.getById(id);
  }

  create(bonus: BonusModel): Observable<BonusModel> {
    if (bonus.type) bonus.type = bonus.type.trim();
    return this.bonusApi.create(bonus);
  }

  update(id: number | string, bonus: BonusModel): Observable<BonusModel> {
    if (bonus.type) bonus.type = bonus.type.trim();
    return this.bonusApi.update(id, bonus);
  }

  delete(id: number | string): Observable<void> {
    return this.bonusApi.delete(id);
  }
}
