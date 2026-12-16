import { Injectable } from '@angular/core';
import { GenericStockService } from './generic-stock.service';
import { TaxApi } from '../api/tax.api';
import { TaxModel, TaxRequest } from '../models/tax.model';

@Injectable({
  providedIn: 'root',
})
export class TaxService extends GenericStockService<TaxModel, TaxRequest> {
  constructor(api: TaxApi) {
    super(api);
  }
}

