import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TransacoesService {
  constructor(private api: ApiService) {}

  // getTransacoes(): Observable<any> {
  //   return this.api.getDados('transacoes');
  // }
  
  // Adicione outros métodos específicos de transações aqui
}
