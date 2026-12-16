import { Injectable } from '@angular/core';
import { GenericStockApi } from './generic-stock.api';
import { StockHttpService } from './stock-http.service';
import {
  SupplierQuotationItemModel,
  SupplierQuotationItemRequest,
} from '../models/supplier-quotation-item.model';

@Injectable({
  providedIn: 'root',
})
export class SupplierQuotationItemApi extends GenericStockApi<
  SupplierQuotationItemModel,
  SupplierQuotationItemRequest
> {
  protected readonly endpoint = 'supplier-quotation-item';

  constructor(http: StockHttpService) {
    super(http);
  }
}

