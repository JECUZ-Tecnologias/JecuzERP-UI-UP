import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { OrganicStructureTypesApi } from '../api/organic-structure-types.api'; 
import { OrganicStructureType } from '../models/organic-structure-type.model';
 
@Injectable({
  providedIn: 'root' 
}) 
export class OrganicStructureTypesService {

  constructor(private typesApi: OrganicStructureTypesApi) {}

  // Listar todos os tipos de estrutura orgânica
  getAll(params?: any): Observable<OrganicStructureType[]> {
    return this.typesApi.getAll(params).pipe(
      map((res: any) => {
        // Normaliza a resposta paginada ou array directo
        const list = Array.isArray(res) ? res : (res?.content || res?.data || []);
        return list as OrganicStructureType[];
      })
    );
  }

  // Obter um tipo específico por ID ou UUID
  getById(id: number | string): Observable<OrganicStructureType> {
    return this.typesApi.getById(id);
  }

  // Criar um novo tipo de estrutura orgânica
  create(type: Partial<OrganicStructureType>): Observable<OrganicStructureType> {
    return this.typesApi.create(type);
  }

  // Atualizar os dados de um tipo existente
  update(id: number | string, type: Partial<OrganicStructureType>): Observable<OrganicStructureType> {
    return this.typesApi.update(id, type);
  }

  // Eliminar/Desativar um tipo de estrutura orgânica
  delete(id: number | string): Observable<void> {
    return this.typesApi.delete(id);
  }
}