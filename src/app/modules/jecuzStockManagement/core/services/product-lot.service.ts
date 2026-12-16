import { Injectable } from '@angular/core';
import { GenericStockService } from './generic-stock.service';
import { ProductLotApi } from '../api/product-lot.api';
import { ProductLotModel, ProductLotRequest } from '../models/product-lot.model';

@Injectable({
  providedIn: 'root',
})
export class ProductLotService extends GenericStockService<ProductLotModel, ProductLotRequest> {
  constructor(api: ProductLotApi) {
    super(api);
  }
}
