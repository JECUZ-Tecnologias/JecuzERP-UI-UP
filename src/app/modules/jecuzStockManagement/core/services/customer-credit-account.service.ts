import { Injectable } from '@angular/core';
import { GenericStockService } from './generic-stock.service';
import { CustomerCreditAccountApi } from '../api/customer-credit-account.api';
import {
  CustomerCreditAccountModel,
  CustomerCreditAccountRequest,
} from '../models/customer-credit-account.model';

@Injectable({
  providedIn: 'root',
})
export class CustomerCreditAccountService extends GenericStockService<
  CustomerCreditAccountModel,
  CustomerCreditAccountRequest
> {
  constructor(api: CustomerCreditAccountApi) {
    super(api);
  }
}

