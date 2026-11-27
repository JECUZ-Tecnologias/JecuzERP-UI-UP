import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  constructor(private api: ApiService) {}

  // getResumoDashboard(): Observable<any> {
  //   return this.api.getDados('dashboard/resumo');
  // }
  // Adicione outros métodos específicos do dashboard aqui
}
