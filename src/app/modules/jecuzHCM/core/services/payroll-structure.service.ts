import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { PayrollStructure } from '../models/payroll-structure.model';

@Injectable({
  providedIn: 'root'
})
export class PayrollStructureService {
  private mockStructures: PayrollStructure[] = [
    { id: 1, nome: 'Geral' },
    { id: 2, nome: 'Departamento TI' },
    { id: 3, nome: 'Departamento RH' }
  ];

  list(): Observable<PayrollStructure[]> {
    return of(this.mockStructures);
  }
}
