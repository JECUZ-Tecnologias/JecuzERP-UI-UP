import { Injectable } from '@angular/core';
import { GenericStockApi } from './generic-stock.api';
import { StockHttpService } from './stock-http.service';
import {
  SupplierQuotationModel,
  SupplierQuotationRequest,
} from '../models/supplier-quotation.model';

@Injectable({
  providedIn: 'root',
})
export class SupplierQuotationApi extends GenericStockApi<
  SupplierQuotationModel,
  SupplierQuotationRequest
> {
  protected readonly endpoint = 'supplier-quotation';

  constructor(http: StockHttpService) {
    super(http);
  }
}

