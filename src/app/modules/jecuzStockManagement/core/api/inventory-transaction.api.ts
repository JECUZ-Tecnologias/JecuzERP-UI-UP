import { Injectable } from '@angular/core';
import { GenericStockApi } from './generic-stock.api';
import { StockHttpService } from './stock-http.service';
import {
  InventoryTransactionModel,
  InventoryTransactionRequest,
} from '../models/inventory-transaction.model';

@Injectable({
  providedIn: 'root',
})
export class InventoryTransactionApi extends GenericStockApi<
  InventoryTransactionModel,
  InventoryTransactionRequest
> {
  protected readonly endpoint = 'inventory-transaction';

  constructor(http: StockHttpService) {
    super(http);
  }
}

