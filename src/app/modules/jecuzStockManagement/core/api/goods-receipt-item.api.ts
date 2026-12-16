import { Injectable } from '@angular/core';
import { GenericStockApi } from './generic-stock.api';
import { StockHttpService } from './stock-http.service';
import {
  GoodsReceiptItemModel,
  GoodsReceiptItemRequest,
} from '../models/goods-receipt-item.model';

@Injectable({
  providedIn: 'root',
})
export class GoodsReceiptItemApi extends GenericStockApi<
  GoodsReceiptItemModel,
  GoodsReceiptItemRequest
> {
  protected readonly endpoint = 'goods-receipt-item';

  constructor(http: StockHttpService) {
    super(http);
  }
}

