import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class RelatoriosService {

  constructor(private api: ApiService) {}

    getAuditorias(companyId: number) {
      return this.api.get(`audit/company/${companyId}`);
    }

}
