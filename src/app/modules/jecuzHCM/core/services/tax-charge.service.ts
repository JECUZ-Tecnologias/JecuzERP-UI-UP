import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { TaxChargeApi } from '../api/tax-charge.api';
import { TaxChargeModel } from '../models/tax-charge.model';

@Injectable({
  providedIn: 'root',
})
export class TaxChargeService {
  constructor(private taxChargeApi: TaxChargeApi) {}

  getAll(params?: any): Observable<TaxChargeModel[]> {
    return this.taxChargeApi.getAll(params);
  }

  getById(id: number | string): Observable<TaxChargeModel> {
    return this.taxChargeApi.getById(id);
  }

  create(taxCharge: TaxChargeModel): Observable<TaxChargeModel> {
    if (taxCharge.taxCode)
      taxCharge.taxCode = taxCharge.taxCode.toUpperCase().trim();
    if (taxCharge.taxName) taxCharge.taxName = taxCharge.taxName.trim();
    return this.taxChargeApi.create(taxCharge);
  }

  update(
    id: number | string,
    taxCharge: TaxChargeModel,
  ): Observable<TaxChargeModel> {
    if (taxCharge.taxCode)
      taxCharge.taxCode = taxCharge.taxCode.toUpperCase().trim();
    if (taxCharge.taxName) taxCharge.taxName = taxCharge.taxName.trim();
    return this.taxChargeApi.update(id, taxCharge);
  }

  delete(id: number | string): Observable<void> {
    return this.taxChargeApi.delete(id);
  }
}
