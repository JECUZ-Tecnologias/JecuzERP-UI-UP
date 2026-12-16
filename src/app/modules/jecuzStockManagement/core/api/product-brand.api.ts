import { Injectable } from '@angular/core';
import { GenericStockApi } from './generic-stock.api';
import { StockHttpService } from './stock-http.service';
import { ProductBrandModel, ProductBrandRequest } from '../models/product-brand.model';

@Injectable({
  providedIn: 'root',
})
export class ProductBrandApi extends GenericStockApi<ProductBrandModel, ProductBrandRequest> {
  protected readonly endpoint = 'product-brand';

  constructor(http: StockHttpService) {
    super(http);
  }
}
