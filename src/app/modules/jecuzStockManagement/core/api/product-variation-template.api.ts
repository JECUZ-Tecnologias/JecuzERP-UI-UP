import { Injectable } from '@angular/core';
import { GenericStockApi } from './generic-stock.api';
import { StockHttpService } from './stock-http.service';
import {
  ProductVariationTemplateModel,
  ProductVariationTemplateRequest,
} from '../models/product-variation-template.model';

@Injectable({
  providedIn: 'root',
})
export class ProductVariationTemplateApi extends GenericStockApi<
  ProductVariationTemplateModel,
  ProductVariationTemplateRequest
> {
  protected readonly endpoint = 'product-variation-template';

  constructor(http: StockHttpService) {
    super(http);
  }
}

