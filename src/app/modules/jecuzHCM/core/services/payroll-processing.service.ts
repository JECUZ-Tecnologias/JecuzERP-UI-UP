import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, of, BehaviorSubject, throwError } from 'rxjs';
import { delay, catchError, map } from 'rxjs/operators';
import { PayrollProcessing } from '../models/payroll-processing.model';

@Injectable({ providedIn: 'root' })
export class PayrollProcessingService {
  private apiUrl = '/api/payroll-processing'; // URL da API real
  private useMock = true; // alterna entre mock e API real

  // 🔥 Base de dados simulada com base no modelo PayrollProcessing
  private mockProcessamentos = new BehaviorSubject<PayrollProcessing[]>([
    {
      id: 1,
      colaborador: 'Moisés Bumba',
      base: 150000,
      subsidios: 20000,
      deducoesFacultativas: [
        { tipo: 'Plano de Saúde', valor: 5000 },
        { tipo: 'Empréstimo', valor: 10000 }
      ],
      bruto: 170000,
      inssTrabalhador: 5100,
      inssEmpresa: 13600,
      irt: 8000,
      liquido: 151900,
      totalInss: 18700,
      totalEncargos: 183600,
      totalPagoEmpresa: 188700
    },
    {
      id: 2,
      colaborador: 'Ana Silva',
      base: 100000,
      subsidios: 15000,
      deducoesFacultativas: [
        { tipo: 'Seguro', valor: 3000 }
      ],
      bruto: 115000,
      inssTrabalhador: 3450,
      inssEmpresa: 9200,
      irt: 5000,
      liquido: 103550,
      totalInss: 12650,
      totalEncargos: 124200,
      totalPagoEmpresa: 118450
    }
  ]);

  constructor(private http: HttpClient) {}

  // LISTAR
  list(): Observable<PayrollProcessing[]> {
    if (this.useMock) {
      return this.mockProcessamentos.asObservable().pipe(delay(500));
    }
    return this.http.get<PayrollProcessing[]>(this.apiUrl).pipe(
      catchError(this.handleError.bind(this))
    );
  }

  // OBTER POR ID
  getById(id: number): Observable<PayrollProcessing> {
    if (this.useMock) {
      const item = this.mockProcessamentos.value.find(x => x.id === id);
      if (!item) {
        return throwError(() => new Error(`Processamento com ID ${id} não encontrado`));
      }
      return of(item).pipe(delay(300));
    }
    return this.http.get<PayrollProcessing>(`${this.apiUrl}/${id}`).pipe(
      catchError(this.handleError.bind(this))
    );
  }

  // CRIAR
  create(data: PayrollProcessing): Observable<PayrollProcessing> {
    if (this.useMock) {
      const list = this.mockProcessamentos.value;
      const newItem = { ...data, id: this.generateId() };
      this.mockProcessamentos.next([...list, newItem]);
      return of(newItem).pipe(delay(700));
    }
    return this.http.post<PayrollProcessing>(this.apiUrl, data).pipe(
      map(response => {
        const list = this.mockProcessamentos.value;
        this.mockProcessamentos.next([...list, response]);
        return response;
      }),
      catchError(this.handleError.bind(this))
    );
  }

  // EDITAR
  update(id: number, data: Partial<PayrollProcessing>): Observable<PayrollProcessing> {
    if (this.useMock) {
      const list = this.mockProcessamentos.value.map(item =>
        item.id === id ? { ...item, ...data } : item
      );
      const updated = list.find(i => i.id === id)!;
      this.mockProcessamentos.next(list);
      return of(updated).pipe(delay(700));
    }
    return this.http.put<PayrollProcessing>(`${this.apiUrl}/${id}`, data).pipe(
      catchError(this.handleError.bind(this))
    );
  }

  // APAGAR
  delete(id: number): Observable<any> {
    if (this.useMock) {
      const list = this.mockProcessamentos.value.filter(item => item.id !== id);
      this.mockProcessamentos.next(list);
      return of({ success: true }).pipe(delay(500));
    }
    return this.http.delete<any>(`${this.apiUrl}/${id}`).pipe(
      catchError(this.handleError.bind(this))
    );
  }

  // Helpers
  private generateId(): number {
    const list = this.mockProcessamentos.value;
    return list.length ? Math.max(...list.map(i => i.id!)) + 1 : 1;
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    console.error('PayrollProcessingService Error:', error);
    return throwError(() => error);
  }

  setUseMock(useMock: boolean): void {
    this.useMock = useMock;
  }
}
