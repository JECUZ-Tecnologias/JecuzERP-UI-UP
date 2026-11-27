import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IrtTaxApi } from '../api/irt-tax.api';
import { IrtTaxModel } from '../models/irt-tax.model';

@Injectable({
  providedIn: 'root',
})
export class IrtTaxService {
  constructor(private irtTaxApi: IrtTaxApi) {}

  getAll(params?: any): Observable<IrtTaxModel[]> {
    return this.irtTaxApi.getAll(params);
  }

  getById(id: number | string): Observable<IrtTaxModel> {
    return this.irtTaxApi.getById(id);
  }

  create(irtTax: IrtTaxModel): Observable<IrtTaxModel> {
    if (irtTax.scale) irtTax.scale = irtTax.scale.toUpperCase().trim();
    return this.irtTaxApi.create(irtTax);
  }

  update(id: number | string, irtTax: IrtTaxModel): Observable<IrtTaxModel> {
    if (irtTax.scale) irtTax.scale = irtTax.scale.toUpperCase().trim();
    return this.irtTaxApi.update(id, irtTax);
  }

  delete(id: number | string): Observable<void> {
    return this.irtTaxApi.delete(id);
  }
}
