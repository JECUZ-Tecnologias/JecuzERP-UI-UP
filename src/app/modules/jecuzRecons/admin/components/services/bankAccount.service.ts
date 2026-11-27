import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class bankAccountService {
  constructor(private api: ApiService) {}

  getBankAccounts(): Observable<any> {
    return this.api.get('/bank-accounts');
  }

}
