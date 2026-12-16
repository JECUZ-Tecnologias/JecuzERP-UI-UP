import { Injectable } from '@angular/core';
import { GenericStockService } from './generic-stock.service';
import { BranchApi } from '../api/branch.api';
import { BranchModel, BranchRequest } from '../models/branch.model';

@Injectable({
  providedIn: 'root',
})
export class BranchService extends GenericStockService<BranchModel, BranchRequest> {
  constructor(api: BranchApi) {
    super(api);
  }
}
