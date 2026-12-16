import { Injectable } from '@angular/core';
import { GenericStockService } from './generic-stock.service';
import { GoodsReceiptItemApi } from '../api/goods-receipt-item.api';
import {
  GoodsReceiptItemModel,
  GoodsReceiptItemRequest,
} from '../models/goods-receipt-item.model';

@Injectable({
  providedIn: 'root',
})
export class GoodsReceiptItemService extends GenericStockService<
  GoodsReceiptItemModel,
  GoodsReceiptItemRequest
> {
  constructor(api: GoodsReceiptItemApi) {
    super(api);
  }
}

