import { Injectable } from '@angular/core';
import { GenericStockApi } from './generic-stock.api';
import { StockHttpService } from './stock-http.service';
import {
  PurchaseRequisitionItemModel,
  PurchaseRequisitionItemRequest,
} from '../models/purchase-requisition-item.model';

@Injectable({
  providedIn: 'root',
})
export class PurchaseRequisitionItemApi extends GenericStockApi<
  PurchaseRequisitionItemModel,
  PurchaseRequisitionItemRequest
> {
  protected readonly endpoint = 'purchase-requisition-item';

  constructor(http: StockHttpService) {
    super(http);
  }
}

