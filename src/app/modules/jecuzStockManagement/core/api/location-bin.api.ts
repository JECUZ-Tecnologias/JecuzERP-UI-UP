import { Injectable } from '@angular/core';
import { GenericStockApi } from './generic-stock.api';
import { StockHttpService } from './stock-http.service';
import { LocationBinModel, LocationBinRequest } from '../models/location-bin.model';

@Injectable({
  providedIn: 'root',
})
export class LocationBinApi extends GenericStockApi<LocationBinModel, LocationBinRequest> {
  protected readonly endpoint = 'location-bin';

  constructor(http: StockHttpService) {
    super(http);
  }
}
