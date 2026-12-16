import { Injectable } from '@angular/core';
import { GenericStockService } from './generic-stock.service';
import { WarehouseApi } from '../api/warehouse.api';
import { WarehouseModel, WarehouseRequest } from '../models/warehouse.model';

@Injectable({
  providedIn: 'root',
})
export class WarehouseService extends GenericStockService<WarehouseModel, WarehouseRequest> {
  constructor(api: WarehouseApi) {
    super(api);
  }
}
