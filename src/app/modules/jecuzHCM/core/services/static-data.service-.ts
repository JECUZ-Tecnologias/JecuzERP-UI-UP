import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

import { POSITIONS } from '../shared/static-data/data/positions.data';
import { MANAGERS } from '../shared/static-data/data/managers.data';
import { WORK_LOCATIONS } from '../shared/static-data/data/work-locations.data';
import { ENTERPRISES } from '../shared/static-data/data/enterprises.data';
import { SALARY_STRUCTURES } from '../shared/static-data/data/salary-structure.data';
import { GRADES } from '../shared/static-data/data/grandes.data';
import { LEVELS } from '../shared/static-data/data/levels.data';

import { OrganicStructureService } from './organic-structure.service'; 
import {
  Department,
  Position,
  Manager,
  WorkLocation,
  Enterprise,
  SalaryStructure,
  Grade,
  Level,
} from '../../core/models';

@Injectable({ providedIn: 'root' })
export class StaticDataService {

  // Injetamos o serviço real de departamentos
  constructor(private organicStructureService: OrganicStructureService) {}

  // Como o ficheiro foi removido, este método passa a devolver um array vazio 
  // para evitar quebras síncronas enquanto os componentes não são totalmente refatorados
  getDepartmentsSync(): Department[] { 
    return []; 
  }
  
  // Este método passa a consumir dinamicamente os dados reais da sua API
  getDepartments(): Observable<Department[]> { 
    return this.organicStructureService.getAll(); 
  }

  getPositionsSync(): Position[] { return POSITIONS; }
  getManagersSync(): Manager[] { return MANAGERS; }
  getWorkLocationsSync(): WorkLocation[] { return WORK_LOCATIONS; }
  getEnterprisesSync(): Enterprise[] { return ENTERPRISES; }
  getSalaryStructuresSync(): SalaryStructure[] { return SALARY_STRUCTURES; }
  getGradesSync(): Grade[] { return GRADES; }
  getLevelsSync(): Level[] { return LEVELS; }

  getPositions(): Observable<Position[]> { return of(POSITIONS); }
  getManagers(): Observable<Manager[]> { return of(MANAGERS); }
  getWorkLocations(): Observable<WorkLocation[]> { return of(WORK_LOCATIONS); }
  getEnterprises(): Observable<Enterprise[]> { return of(ENTERPRISES); }
  getGrades(): Observable<Grade[]> { return of(GRADES); }
  getLevels(): Observable<Level[]> { return of(LEVELS); }
  
  // novos métodos para dados pessoais
  getGendersSync() {
    return [
      { id: 1, name: 'Masculino' },
      { id: 2, name: 'Feminino' },
    ];
  }

  getMaritalStatusesSync() {
    return [
      { id: 1, name: 'Casado(a)' },
      { id: 2, name: 'União estável' },
      { id: 3, name: 'Solteiro(a)' },
      { id: 4, name: 'Divorciado(a)' },
      { id: 5, name: 'Viúvo(a)' }
    ];
  }

  getNationalitiesSync() {
    return [
      { id: 1, name: 'Angolana' },
      { id: 2, name: 'Portuguesa' },
      { id: 3, name: 'Brasileira' }
    ];
  }

  getAcademicLevelsSync() {
    return [
      { id: 1, name: 'Ensino Médio' },
      { id: 2, name: 'Licenciatura' },
      { id: 3, name: 'Mestrado' },
      { id: 4, name: 'Doutoramento' }
    ];
  }

  getCitiesSync() {
    return [
      { id: 1, name: 'Luanda' },
      { id: 2, name: 'Benguela' },
      { id: 3, name: 'Huambo' }
    ];
  }

  getContractTypesSync(): { value: string; label: string }[] {
    return [
      { value: 'Indefinido', label: 'Tempo Indeterminado' },
      { value: 'TermoCerto', label: 'A Termo Certo' },
      { value: 'TermoIncerto', label: 'A Termo Incerto' },
      { value: 'Eventual', label: 'Trabalho Eventual' },
      { value: 'Estagio', label: 'Estágio Profissional' },
    ];
  }

  getEmployeeTypesSync(): { value: string; label: string }[] {
    return [
      { value: 'FullTime', label: 'Tempo Integral' },
      { value: 'PartTime', label: 'Meio Período' },
      { value: 'Contractor', label: 'Terceirizado' },
      { value: 'Intern', label: 'Estagiário' },
    ];
  }

  // Categorias de pagamento 
  getPayCategoriesSync(): {
    value: string; label: string
  }[] {
    return [
      { value: 'employee', label: 'Colaborador(a)' },
      { value: 'provider', label: 'Prestador' },
    ];
  }
}