import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { TaxChargeTypeApi } from '../api/tax-charge-type.api';
import { TaxChargeTypeModel } from '../models/tax-charge-type.model';

@Injectable({
  providedIn: 'root',
})
export class TaxChargeTypeService {
  constructor(private taxChargeTypeApi: TaxChargeTypeApi) {}

  getAll(params?: any): Observable<TaxChargeTypeModel[]> {
    return this.taxChargeTypeApi.getAll(params);
  }

  getById(id: number | string): Observable<TaxChargeTypeModel> {
    return this.taxChargeTypeApi.getById(id);
  }

  create(taxChargeType: TaxChargeTypeModel): Observable<TaxChargeTypeModel> {
    if (taxChargeType.code)
      taxChargeType.code = taxChargeType.code.toUpperCase().trim();
    return this.taxChargeTypeApi.create(taxChargeType);
  }

  update(
    id: number | string,
    taxChargeType: TaxChargeTypeModel,
  ): Observable<TaxChargeTypeModel> {
    if (taxChargeType.code)
      taxChargeType.code = taxChargeType.code.toUpperCase().trim();
    return this.taxChargeTypeApi.update(id, taxChargeType);
  }

  delete(id: number | string): Observable<void> {
    return this.taxChargeTypeApi.delete(id);
  }
}
