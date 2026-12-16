import { Injectable } from '@angular/core';
import { GenericStockService } from './generic-stock.service';
import { PurchaseOrderApi } from '../api/purchase-order.api';
import {
  PurchaseOrderModel,
  PurchaseOrderRequest,
} from '../models/purchase-order.model';

@Injectable({
  providedIn: 'root',
})
export class PurchaseOrderService extends GenericStockService<
  PurchaseOrderModel,
  PurchaseOrderRequest
> {
  constructor(api: PurchaseOrderApi) {
    super(api);
  }
}

