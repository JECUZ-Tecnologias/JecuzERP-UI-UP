import { Injectable } from '@angular/core';
import { StatusApi } from '../api/status.api';
import { StatusModel } from '../models/status.model';

@Injectable({ providedIn: 'root' })
export class StatusService {
  constructor(private api: StatusApi) {}

  getAll() {
    return this.api.getAll();
  }
  getById(id: number | string) {
    return this.api.getById(id);
  }
  create(data: StatusModel) {
    return this.api.create(data);
  }
  update(id: number | string, data: StatusModel) {
    return this.api.update(id, data);
  }
  delete(id: number | string) {
    return this.api.delete(id);
  }
}
