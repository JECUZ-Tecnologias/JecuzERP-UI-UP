import { Injectable } from '@angular/core';
import { GenericStockApi } from './generic-stock.api';
import { StockHttpService } from './stock-http.service';
import {
  CustomerCreditAccountModel,
  CustomerCreditAccountRequest,
} from '../models/customer-credit-account.model';

@Injectable({
  providedIn: 'root',
})
export class CustomerCreditAccountApi extends GenericStockApi<
  CustomerCreditAccountModel,
  CustomerCreditAccountRequest
> {
  protected readonly endpoint = 'customer-credit-account';

  constructor(http: StockHttpService) {
    super(http);
  }
}

