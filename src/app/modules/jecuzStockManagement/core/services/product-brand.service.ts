import { Injectable } from '@angular/core';
import { GenericStockService } from './generic-stock.service';
import { ProductBrandApi } from '../api/product-brand.api';
import { ProductBrandModel, ProductBrandRequest } from '../models/product-brand.model';

@Injectable({
  providedIn: 'root',
})
export class ProductBrandService extends GenericStockService<ProductBrandModel, ProductBrandRequest> {
  constructor(api: ProductBrandApi) {
    super(api);
  }
}
