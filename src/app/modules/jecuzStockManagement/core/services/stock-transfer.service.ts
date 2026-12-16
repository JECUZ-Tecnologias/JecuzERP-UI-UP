import { Injectable } from '@angular/core';
import { GenericStockService } from './generic-stock.service';
import { StockTransferApi } from '../api/stock-transfer.api';
import {
  StockTransferModel,
  StockTransferRequest,
} from '../models/stock-transfer.model';

@Injectable({
  providedIn: 'root',
})
export class StockTransferService extends GenericStockService<
  StockTransferModel,
  StockTransferRequest
> {
  constructor(api: StockTransferApi) {
    super(api);
  }
}

