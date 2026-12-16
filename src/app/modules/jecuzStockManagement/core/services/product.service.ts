import { Injectable } from '@angular/core';
import { GenericStockService } from './generic-stock.service';
import { ProductApi } from '../api/product.api';
import { ProductModel, ProductRequest } from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService extends GenericStockService<ProductModel, ProductRequest> {
  constructor(api: ProductApi) {
    super(api);
  }
}
