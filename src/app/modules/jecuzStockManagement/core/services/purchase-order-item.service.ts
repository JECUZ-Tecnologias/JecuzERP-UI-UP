import { Injectable } from '@angular/core';
import { GenericStockService } from './generic-stock.service';
import { PurchaseOrderItemApi } from '../api/purchase-order-item.api';
import {
  PurchaseOrderItemModel,
  PurchaseOrderItemRequest,
} from '../models/purchase-order-item.model';

@Injectable({
  providedIn: 'root',
})
export class PurchaseOrderItemService extends GenericStockService<
  PurchaseOrderItemModel,
  PurchaseOrderItemRequest
> {
  constructor(api: PurchaseOrderItemApi) {
    super(api);
  }
}

