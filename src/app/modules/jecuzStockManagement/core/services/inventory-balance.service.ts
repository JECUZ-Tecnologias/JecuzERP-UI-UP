import { Injectable } from '@angular/core';
import { GenericStockService } from './generic-stock.service';
import { InventoryBalanceApi } from '../api/inventory-balance.api';
import {
  InventoryBalanceModel,
  InventoryBalanceRequest,
} from '../models/inventory-balance.model';

@Injectable({
  providedIn: 'root',
})
export class InventoryBalanceService extends GenericStockService<
  InventoryBalanceModel,
  InventoryBalanceRequest
> {
  constructor(api: InventoryBalanceApi) {
    super(api);
  }
}

