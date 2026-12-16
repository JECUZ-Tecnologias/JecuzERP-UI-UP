import { Injectable } from '@angular/core';
import { GenericStockService } from './generic-stock.service';
import { ProductCategoryApi } from '../api/product-category.api';
import { ProductCategoryModel, ProductCategoryRequest } from '../models/product-category.model';

@Injectable({
  providedIn: 'root',
})
export class ProductCategoryService extends GenericStockService<ProductCategoryModel, ProductCategoryRequest> {
  constructor(api: ProductCategoryApi) {
    super(api);
  }
}
