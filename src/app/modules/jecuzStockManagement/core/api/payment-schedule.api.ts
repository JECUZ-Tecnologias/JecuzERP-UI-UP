import { Injectable } from '@angular/core';
import { GenericStockApi } from './generic-stock.api';
import { StockHttpService } from './stock-http.service';
import {
  PaymentScheduleModel,
  PaymentScheduleRequest,
} from '../models/payment-schedule.model';

@Injectable({
  providedIn: 'root',
})
export class PaymentScheduleApi extends GenericStockApi<
  PaymentScheduleModel,
  PaymentScheduleRequest
> {
  protected readonly endpoint = 'payment-schedule';

  constructor(http: StockHttpService) {
    super(http);
  }
}

