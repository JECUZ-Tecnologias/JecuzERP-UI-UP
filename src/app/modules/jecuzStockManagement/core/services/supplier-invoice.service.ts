import { Injectable } from '@angular/core';
import { GenericStockService } from './generic-stock.service';
import { SupplierInvoiceApi } from '../api/supplier-invoice.api';
import {
  SupplierInvoiceModel,
  SupplierInvoiceRequest,
} from '../models/supplier-invoice.model';

@Injectable({
  providedIn: 'root',
})
export class SupplierInvoiceService extends GenericStockService<
  SupplierInvoiceModel,
  SupplierInvoiceRequest
> {
  constructor(api: SupplierInvoiceApi) {
    super(api);
  }
}

