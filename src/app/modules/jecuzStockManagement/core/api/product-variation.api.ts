import { Injectable } from '@angular/core';
import { GenericStockApi } from './generic-stock.api';
import { StockHttpService } from './stock-http.service';
import {
  ProductVariationModel,
  ProductVariationRequest,
} from '../models/product-variation.model';

@Injectable({
  providedIn: 'root',
})
export class ProductVariationApi extends GenericStockApi<
  ProductVariationModel,
  ProductVariationRequest
> {
  protected readonly endpoint = 'product-variation';

  constructor(http: StockHttpService) {
    super(http);
  }
}

