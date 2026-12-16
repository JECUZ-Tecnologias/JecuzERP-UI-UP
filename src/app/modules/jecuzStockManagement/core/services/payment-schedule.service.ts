import { Injectable } from '@angular/core';
import { GenericStockService } from './generic-stock.service';
import { PaymentScheduleApi } from '../api/payment-schedule.api';
import {
  PaymentScheduleModel,
  PaymentScheduleRequest,
} from '../models/payment-schedule.model';

@Injectable({
  providedIn: 'root',
})
export class PaymentScheduleService extends GenericStockService<
  PaymentScheduleModel,
  PaymentScheduleRequest
> {
  constructor(api: PaymentScheduleApi) {
    super(api);
  }
}

