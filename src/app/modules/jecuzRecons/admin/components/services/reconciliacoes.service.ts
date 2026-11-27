import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ReconciliacoesService {
  constructor(private api: ApiService) {}

  getReconciliacoes(): Observable<any> {
    return this.api.get('/reconciliacoes');
  }
  // Adicione outros métodos específicos de reconciliações aqui
}
