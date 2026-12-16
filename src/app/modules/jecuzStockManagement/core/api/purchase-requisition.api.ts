import { Injectable } from '@angular/core';
import { GenericStockApi } from './generic-stock.api';
import { StockHttpService } from './stock-http.service';
import {
  PurchaseRequisitionModel,
  PurchaseRequisitionRequest,
} from '../models/purchase-requisition.model';

@Injectable({
  providedIn: 'root',
})
export class PurchaseRequisitionApi extends GenericStockApi<
  PurchaseRequisitionModel,
  PurchaseRequisitionRequest
> {
  protected readonly endpoint = 'purchase-requisition';

  constructor(http: StockHttpService) {
    super(http);
  }
}

