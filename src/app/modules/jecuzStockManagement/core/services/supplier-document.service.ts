import { Injectable } from '@angular/core';
import { GenericStockService } from './generic-stock.service';
import { SupplierDocumentApi } from '../api/supplier-document.api';
import {
  SupplierDocumentModel,
  SupplierDocumentRequest,
} from '../models/supplier-document.model';

@Injectable({
  providedIn: 'root',
})
export class SupplierDocumentService extends GenericStockService<
  SupplierDocumentModel,
  SupplierDocumentRequest
> {
  constructor(api: SupplierDocumentApi) {
    super(api);
  }
}

