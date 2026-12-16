import { Injectable } from '@angular/core';
import { GenericStockService } from './generic-stock.service';
import { StockLocationApi } from '../api/stock-location.api';
import { StockLocationModel, StockLocationRequest } from '../models/stock-location.model';

@Injectable({
  providedIn: 'root',
})
export class StockLocationService extends GenericStockService<StockLocationModel, StockLocationRequest> {
  constructor(api: StockLocationApi) {
    super(api);
  }
}
