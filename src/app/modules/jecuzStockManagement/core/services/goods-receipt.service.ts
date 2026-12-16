import { Injectable } from '@angular/core';
import { GenericStockService } from './generic-stock.service';
import { GoodsReceiptApi } from '../api/goods-receipt.api';
import {
  GoodsReceiptModel,
  GoodsReceiptRequest,
} from '../models/goods-receipt.model';

@Injectable({
  providedIn: 'root',
})
export class GoodsReceiptService extends GenericStockService<
  GoodsReceiptModel,
  GoodsReceiptRequest
> {
  constructor(api: GoodsReceiptApi) {
    super(api);
  }
}

