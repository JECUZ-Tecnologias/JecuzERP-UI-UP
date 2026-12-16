import { Injectable } from '@angular/core';
import { GenericStockService } from './generic-stock.service';
import { SupplierQuotationItemApi } from '../api/supplier-quotation-item.api';
import {
  SupplierQuotationItemModel,
  SupplierQuotationItemRequest,
} from '../models/supplier-quotation-item.model';

@Injectable({
  providedIn: 'root',
})
export class SupplierQuotationItemService extends GenericStockService<
  SupplierQuotationItemModel,
  SupplierQuotationItemRequest
> {
  constructor(api: SupplierQuotationItemApi) {
    super(api);
  }
}

