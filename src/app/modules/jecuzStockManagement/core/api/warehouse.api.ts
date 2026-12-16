import { Injectable } from '@angular/core';
import { GenericStockApi } from './generic-stock.api';
import { StockHttpService } from './stock-http.service';
import { WarehouseModel, WarehouseRequest } from '../models/warehouse.model';

@Injectable({
  providedIn: 'root',
})
export class WarehouseApi extends GenericStockApi<WarehouseModel, WarehouseRequest> {
  protected readonly endpoint = 'warehouse';

  constructor(http: StockHttpService) {
    super(http);
  }
}
