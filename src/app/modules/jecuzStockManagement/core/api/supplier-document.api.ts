import { Injectable } from '@angular/core';
import { GenericStockApi } from './generic-stock.api';
import { StockHttpService } from './stock-http.service';
import {
  SupplierDocumentModel,
  SupplierDocumentRequest,
} from '../models/supplier-document.model';

@Injectable({
  providedIn: 'root',
})
export class SupplierDocumentApi extends GenericStockApi<
  SupplierDocumentModel,
  SupplierDocumentRequest
> {
  protected readonly endpoint = 'supplier-document';

  constructor(http: StockHttpService) {
    super(http);
  }
}

