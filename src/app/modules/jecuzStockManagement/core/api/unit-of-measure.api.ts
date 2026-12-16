import { Injectable } from '@angular/core';
import { GenericStockApi } from './generic-stock.api';
import { StockHttpService } from './stock-http.service';
import { UnitOfMeasureModel, UnitOfMeasureRequest } from '../models/unit-of-measure.model';

@Injectable({
  providedIn: 'root',
})
export class UnitOfMeasureApi extends GenericStockApi<UnitOfMeasureModel, UnitOfMeasureRequest> {
  protected readonly endpoint = 'unit-of-measure';

  constructor(http: StockHttpService) {
    super(http);
  }
}
