import { Injectable } from '@angular/core';
import { GenericStockApi } from './generic-stock.api';
import { StockHttpService } from './stock-http.service';
import {
  ProductImageModel,
  ProductImageRequest,
} from '../models/product-image.model';

@Injectable({
  providedIn: 'root',
})
export class ProductImageApi extends GenericStockApi<
  ProductImageModel,
  ProductImageRequest
> {
  protected readonly endpoint = 'product-image';

  constructor(http: StockHttpService) {
    super(http);
  }
}

