import { Injectable } from '@angular/core';
import { GenericStockApi } from './generic-stock.api';
import { StockHttpService } from './stock-http.service';
import { StockLocationModel, StockLocationRequest } from '../models/stock-location.model';

@Injectable({
  providedIn: 'root',
})
export class StockLocationApi extends GenericStockApi<StockLocationModel, StockLocationRequest> {
  protected readonly endpoint = 'stock-location';

  constructor(http: StockHttpService) {
    super(http);
  }
}
