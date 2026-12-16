import { Injectable } from '@angular/core';
import { GenericStockApi } from './generic-stock.api';
import { StockHttpService } from './stock-http.service';
import {
  SupplierRatingModel,
  SupplierRatingRequest,
} from '../models/supplier-rating.model';

@Injectable({
  providedIn: 'root',
})
export class SupplierRatingApi extends GenericStockApi<
  SupplierRatingModel,
  SupplierRatingRequest
> {
  protected readonly endpoint = 'supplier-rating';

  constructor(http: StockHttpService) {
    super(http);
  }
}

