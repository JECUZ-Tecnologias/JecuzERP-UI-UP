import { Injectable } from '@angular/core';
import { GenericStockApi } from './generic-stock.api';
import { StockHttpService } from './stock-http.service';
import {
  ProductVariationValueModel,
  ProductVariationValueRequest,
} from '../models/product-variation-value.model';

@Injectable({
  providedIn: 'root',
})
export class ProductVariationValueApi extends GenericStockApi<
  ProductVariationValueModel,
  ProductVariationValueRequest
> {
  protected readonly endpoint = 'product-variation-value';

  constructor(http: StockHttpService) {
    super(http);
  }
}

