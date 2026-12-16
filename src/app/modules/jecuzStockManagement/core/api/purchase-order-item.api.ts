import { Injectable } from '@angular/core';
import { GenericStockApi } from './generic-stock.api';
import { StockHttpService } from './stock-http.service';
import {
  PurchaseOrderItemModel,
  PurchaseOrderItemRequest,
} from '../models/purchase-order-item.model';

@Injectable({
  providedIn: 'root',
})
export class PurchaseOrderItemApi extends GenericStockApi<
  PurchaseOrderItemModel,
  PurchaseOrderItemRequest
> {
  protected readonly endpoint = 'purchase-order-item';

  constructor(http: StockHttpService) {
    super(http);
  }
}

