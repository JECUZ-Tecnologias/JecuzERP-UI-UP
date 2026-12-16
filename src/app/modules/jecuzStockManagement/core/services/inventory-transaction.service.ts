import { Injectable } from '@angular/core';
import { GenericStockService } from './generic-stock.service';
import { InventoryTransactionApi } from '../api/inventory-transaction.api';
import {
  InventoryTransactionModel,
  InventoryTransactionRequest,
} from '../models/inventory-transaction.model';

@Injectable({
  providedIn: 'root',
})
export class InventoryTransactionService extends GenericStockService<
  InventoryTransactionModel,
  InventoryTransactionRequest
> {
  constructor(api: InventoryTransactionApi) {
    super(api);
  }
}

