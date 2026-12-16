import { Injectable } from '@angular/core';
import { GenericStockService } from './generic-stock.service';
import { CostCenterApi } from '../api/cost-center.api';
import { CostCenterModel, CostCenterRequest } from '../models/cost-center.model';

@Injectable({
  providedIn: 'root',
})
export class CostCenterService extends GenericStockService<CostCenterModel, CostCenterRequest> {
  constructor(api: CostCenterApi) {
    super(api);
  }
}

