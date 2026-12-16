import { Injectable } from '@angular/core';
import { GenericStockService } from './generic-stock.service';
import { ProductImageApi } from '../api/product-image.api';
import {
  ProductImageModel,
  ProductImageRequest,
} from '../models/product-image.model';

@Injectable({
  providedIn: 'root',
})
export class ProductImageService extends GenericStockService<
  ProductImageModel,
  ProductImageRequest
> {
  constructor(api: ProductImageApi) {
    super(api);
  }
}

