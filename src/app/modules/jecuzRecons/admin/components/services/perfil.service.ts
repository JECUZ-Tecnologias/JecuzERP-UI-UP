import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PerfilService {
  constructor(private api: ApiService) {}

  // getPerfilUsuario(): Observable<any> {
  //   return this.api.getDados('perfil');
  // }
  
  // Adicione outros métodos específicos do perfil aqui
}
