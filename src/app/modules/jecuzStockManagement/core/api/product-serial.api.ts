import { Injectable } from '@angular/core';
import { GenericStockApi } from './generic-stock.api';
import { StockHttpService } from './stock-http.service';
import {
  ProductSerialModel,
  ProductSerialRequest,
} from '../models/product-serial.model';

@Injectable({
  providedIn: 'root',
})
export class ProductSerialApi extends GenericStockApi<
  ProductSerialModel,
  ProductSerialRequest
> {
  protected readonly endpoint = 'product-serial';

  constructor(http: StockHttpService) {
    super(http);
  }
}

