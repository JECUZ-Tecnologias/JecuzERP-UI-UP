import { Injectable } from '@angular/core';
import { GenericStockService } from './generic-stock.service';
import { SupplierRatingApi } from '../api/supplier-rating.api';
import {
  SupplierRatingModel,
  SupplierRatingRequest,
} from '../models/supplier-rating.model';

@Injectable({
  providedIn: 'root',
})
export class SupplierRatingService extends GenericStockService<
  SupplierRatingModel,
  SupplierRatingRequest
> {
  constructor(api: SupplierRatingApi) {
    super(api);
  }
}

