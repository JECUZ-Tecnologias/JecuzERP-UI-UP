import { Injectable } from '@angular/core';
import { GenericStockApi } from './generic-stock.api';
import { StockHttpService } from './stock-http.service';
import { ProductCategoryModel, ProductCategoryRequest } from '../models/product-category.model';

@Injectable({
  providedIn: 'root',
})
export class ProductCategoryApi extends GenericStockApi<ProductCategoryModel, ProductCategoryRequest> {
  protected readonly endpoint = 'product-category';

  constructor(http: StockHttpService) {
    super(http);
  }
}
