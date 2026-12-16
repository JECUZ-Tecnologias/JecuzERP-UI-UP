import { Injectable } from '@angular/core';
import { GenericStockService } from './generic-stock.service';
import { ProductVariationApi } from '../api/product-variation.api';
import {
  ProductVariationModel,
  ProductVariationRequest,
} from '../models/product-variation.model';

@Injectable({
  providedIn: 'root',
})
export class ProductVariationService extends GenericStockService<
  ProductVariationModel,
  ProductVariationRequest
> {
  constructor(api: ProductVariationApi) {
    super(api);
  }
}

