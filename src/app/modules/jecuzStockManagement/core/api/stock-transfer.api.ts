import { Injectable } from '@angular/core';
import { GenericStockApi } from './generic-stock.api';
import { StockHttpService } from './stock-http.service';
import {
  StockTransferModel,
  StockTransferRequest,
} from '../models/stock-transfer.model';

@Injectable({
  providedIn: 'root',
})
export class StockTransferApi extends GenericStockApi<
  StockTransferModel,
  StockTransferRequest
> {
  protected readonly endpoint = 'stock-transfer';

  constructor(http: StockHttpService) {
    super(http);
  }
}

