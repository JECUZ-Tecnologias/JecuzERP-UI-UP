import { Injectable } from '@angular/core';
import { GenericStockApi } from './generic-stock.api';
import { StockHttpService } from './stock-http.service';
import {
  SupplierInvoiceModel,
  SupplierInvoiceRequest,
} from '../models/supplier-invoice.model';

@Injectable({
  providedIn: 'root',
})
export class SupplierInvoiceApi extends GenericStockApi<
  SupplierInvoiceModel,
  SupplierInvoiceRequest
> {
  protected readonly endpoint = 'supplier-invoice';

  constructor(http: StockHttpService) {
    super(http);
  }
}

