import { Injectable } from '@angular/core';
import { GenericStockService } from './generic-stock.service';
import { PurchaseRequisitionItemApi } from '../api/purchase-requisition-item.api';
import {
  PurchaseRequisitionItemModel,
  PurchaseRequisitionItemRequest,
} from '../models/purchase-requisition-item.model';

@Injectable({
  providedIn: 'root',
})
export class PurchaseRequisitionItemService extends GenericStockService<
  PurchaseRequisitionItemModel,
  PurchaseRequisitionItemRequest
> {
  constructor(api: PurchaseRequisitionItemApi) {
    super(api);
  }
}

