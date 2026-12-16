import { Injectable } from '@angular/core';
import { GenericStockApi } from './generic-stock.api';
import { StockHttpService } from './stock-http.service';
import { CostCenterModel, CostCenterRequest } from '../models/cost-center.model';

@Injectable({
  providedIn: 'root',
})
export class CostCenterApi extends GenericStockApi<CostCenterModel, CostCenterRequest> {
  protected readonly endpoint = 'cost-center';

  constructor(http: StockHttpService) {
    super(http);
  }
}

