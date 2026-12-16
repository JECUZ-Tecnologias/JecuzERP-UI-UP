import { Injectable } from '@angular/core';
import { GenericStockService } from './generic-stock.service';
import { LocationBinApi } from '../api/location-bin.api';
import { LocationBinModel, LocationBinRequest } from '../models/location-bin.model';

@Injectable({
  providedIn: 'root',
})
export class LocationBinService extends GenericStockService<LocationBinModel, LocationBinRequest> {
  constructor(api: LocationBinApi) {
    super(api);
  }
}
