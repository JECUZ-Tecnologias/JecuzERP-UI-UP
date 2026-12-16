import { Injectable } from '@angular/core';
import { GenericStockService } from './generic-stock.service';
import { SupplierQuotationApi } from '../api/supplier-quotation.api';
import {
  SupplierQuotationModel,
  SupplierQuotationRequest,
} from '../models/supplier-quotation.model';

@Injectable({
  providedIn: 'root',
})
export class SupplierQuotationService extends GenericStockService<
  SupplierQuotationModel,
  SupplierQuotationRequest
> {
  constructor(api: SupplierQuotationApi) {
    super(api);
  }
}

