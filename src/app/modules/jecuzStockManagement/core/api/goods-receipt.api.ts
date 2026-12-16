import { Injectable } from '@angular/core';
import { GenericStockApi } from './generic-stock.api';
import { StockHttpService } from './stock-http.service';
import {
  GoodsReceiptModel,
  GoodsReceiptRequest,
} from '../models/goods-receipt.model';

@Injectable({
  providedIn: 'root',
})
export class GoodsReceiptApi extends GenericStockApi<
  GoodsReceiptModel,
  GoodsReceiptRequest
> {
  protected readonly endpoint = 'goods-receipt';

  constructor(http: StockHttpService) {
    super(http);
  }
}

