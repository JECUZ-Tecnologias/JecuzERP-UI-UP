import { Injectable } from '@angular/core';
import { GenericStockApi } from './generic-stock.api';
import { StockHttpService } from './stock-http.service';
import { ProductModel, ProductRequest } from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductApi extends GenericStockApi<ProductModel, ProductRequest> {
  protected readonly endpoint = 'product';

  constructor(http: StockHttpService) {
    super(http);
  }
}
