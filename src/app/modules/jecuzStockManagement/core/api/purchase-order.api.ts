import { Injectable } from '@angular/core';
import { GenericStockApi } from './generic-stock.api';
import { StockHttpService } from './stock-http.service';
import {
  PurchaseOrderModel,
  PurchaseOrderRequest,
} from '../models/purchase-order.model';

@Injectable({
  providedIn: 'root',
})
export class PurchaseOrderApi extends GenericStockApi<
  PurchaseOrderModel,
  PurchaseOrderRequest
> {
  protected readonly endpoint = 'purchase-order';

  constructor(http: StockHttpService) {
    super(http);
  }
}

