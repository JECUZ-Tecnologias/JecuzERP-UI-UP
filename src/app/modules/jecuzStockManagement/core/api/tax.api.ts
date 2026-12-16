import { Injectable } from '@angular/core';
import { GenericStockApi } from './generic-stock.api';
import { StockHttpService } from './stock-http.service';
import { TaxModel, TaxRequest } from '../models/tax.model';

@Injectable({
  providedIn: 'root',
})
export class TaxApi extends GenericStockApi<TaxModel, TaxRequest> {
  protected readonly endpoint = 'tax';

  constructor(http: StockHttpService) {
    super(http);
  }
}

