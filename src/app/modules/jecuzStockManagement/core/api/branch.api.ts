import { Injectable } from '@angular/core';
import { GenericStockApi } from './generic-stock.api';
import { StockHttpService } from './stock-http.service';
import { BranchModel, BranchRequest } from '../models/branch.model';

@Injectable({
  providedIn: 'root',
})
export class BranchApi extends GenericStockApi<BranchModel, BranchRequest> {
  protected readonly endpoint = 'branch';

  constructor(http: StockHttpService) {
    super(http);
  }
}
