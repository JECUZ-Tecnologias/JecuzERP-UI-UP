import { Injectable } from '@angular/core';
import { GenericStockApi } from './generic-stock.api';
import { StockHttpService } from './stock-http.service';
import { ProductLotModel, ProductLotRequest } from '../models/product-lot.model';

@Injectable({
  providedIn: 'root',
})
export class ProductLotApi extends GenericStockApi<ProductLotModel, ProductLotRequest> {
  protected readonly endpoint = 'product-lot';

  constructor(http: StockHttpService) {
    super(http);
  }
}
