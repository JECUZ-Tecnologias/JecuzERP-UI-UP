import { Injectable } from '@angular/core';
import { GenericStockApi } from './generic-stock.api';
import { StockHttpService } from './stock-http.service';
import {
  InventoryBalanceModel,
  InventoryBalanceRequest,
} from '../models/inventory-balance.model';

@Injectable({
  providedIn: 'root',
})
export class InventoryBalanceApi extends GenericStockApi<
  InventoryBalanceModel,
  InventoryBalanceRequest
> {
  protected readonly endpoint = 'inventory-balance';

  constructor(http: StockHttpService) {
    super(http);
  }
}

