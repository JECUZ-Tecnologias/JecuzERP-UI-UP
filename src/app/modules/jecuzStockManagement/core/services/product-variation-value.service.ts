import { Injectable } from '@angular/core';
import { GenericStockService } from './generic-stock.service';
import { ProductVariationValueApi } from '../api/product-variation-value.api';
import {
  ProductVariationValueModel,
  ProductVariationValueRequest,
} from '../models/product-variation-value.model';

@Injectable({
  providedIn: 'root',
})
export class ProductVariationValueService extends GenericStockService<
  ProductVariationValueModel,
  ProductVariationValueRequest
> {
  constructor(api: ProductVariationValueApi) {
    super(api);
  }
}

