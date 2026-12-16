import { Injectable } from '@angular/core';
import { GenericStockService } from './generic-stock.service';
import { UnitOfMeasureApi } from '../api/unit-of-measure.api';
import { UnitOfMeasureModel, UnitOfMeasureRequest } from '../models/unit-of-measure.model';

@Injectable({
  providedIn: 'root',
})
export class UnitOfMeasureService extends GenericStockService<UnitOfMeasureModel, UnitOfMeasureRequest> {
  constructor(api: UnitOfMeasureApi) {
    super(api);
  }
}
