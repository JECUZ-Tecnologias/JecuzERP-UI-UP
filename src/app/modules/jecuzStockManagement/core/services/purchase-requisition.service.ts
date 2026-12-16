import { Injectable } from '@angular/core';
import { GenericStockService } from './generic-stock.service';
import { PurchaseRequisitionApi } from '../api/purchase-requisition.api';
import {
  PurchaseRequisitionModel,
  PurchaseRequisitionRequest,
} from '../models/purchase-requisition.model';

@Injectable({
  providedIn: 'root',
})
export class PurchaseRequisitionService extends GenericStockService<
  PurchaseRequisitionModel,
  PurchaseRequisitionRequest
> {
  constructor(api: PurchaseRequisitionApi) {
    super(api);
  }
}

