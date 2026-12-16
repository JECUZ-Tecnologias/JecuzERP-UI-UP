import { Injectable } from '@angular/core';
import { GenericStockApi } from './generic-stock.api';
import { StockHttpService } from './stock-http.service';
import { SupplierModel, SupplierRequest } from '../models/supplier.model';

@Injectable({
  providedIn: 'root',
})
export class SupplierApi extends GenericStockApi<SupplierModel, SupplierRequest> {
  protected readonly endpoint = 'supplier';

  constructor(http: StockHttpService) {
    super(http);
  }
}
