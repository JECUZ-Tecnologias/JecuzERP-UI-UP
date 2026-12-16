import { Injectable } from '@angular/core';
import { GenericStockService } from './generic-stock.service';
import { ProductVariationTemplateApi } from '../api/product-variation-template.api';
import {
  ProductVariationTemplateModel,
  ProductVariationTemplateRequest,
} from '../models/product-variation-template.model';

@Injectable({
  providedIn: 'root',
})
export class ProductVariationTemplateService extends GenericStockService<
  ProductVariationTemplateModel,
  ProductVariationTemplateRequest
> {
  constructor(api: ProductVariationTemplateApi) {
    super(api);
  }
}

