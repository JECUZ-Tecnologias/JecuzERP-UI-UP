import { Injectable } from '@angular/core';
import { GenericStockService } from './generic-stock.service';
import { SupplierApi } from '../api/supplier.api';
import { SupplierModel, SupplierRequest } from '../models/supplier.model';

@Injectable({
  providedIn: 'root',
})
export class SupplierService extends GenericStockService<SupplierModel, SupplierRequest> {
  constructor(api: SupplierApi) {
    super(api);
  }
}
