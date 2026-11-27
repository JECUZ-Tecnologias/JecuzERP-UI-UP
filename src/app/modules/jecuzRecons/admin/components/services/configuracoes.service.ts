import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ConfiguracoesService {
  constructor(private api: ApiService) {}

  // getConfiguracoes(): Observable<any> {
  //   return this.api.getDados('configuracoes');
  // }
  // Adicione outros métodos específicos de configurações aqui
}
