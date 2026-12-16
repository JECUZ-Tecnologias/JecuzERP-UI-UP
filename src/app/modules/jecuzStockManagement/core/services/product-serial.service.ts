import { Injectable } from '@angular/core';
import { GenericStockService } from './generic-stock.service';
import { ProductSerialApi } from '../api/product-serial.api';
import {
  ProductSerialModel,
  ProductSerialRequest,
} from '../models/product-serial.model';

@Injectable({
  providedIn: 'root',
})
export class ProductSerialService extends GenericStockService<
  ProductSerialModel,
  ProductSerialRequest
> {
  constructor(api: ProductSerialApi) {
    super(api);
  }
}

