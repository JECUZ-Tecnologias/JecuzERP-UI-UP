import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { PayrollRunApi } from '@core/api/payroll-run.api';
import { PayrollRunResponse } from '@core/models/payroll-run.model';

@Injectable({ providedIn: 'root' })
export class PayrollRunService {
  private loadingSubject = new BehaviorSubject<boolean>(false);
  public loading$ = this.loadingSubject.asObservable();

  private errorSubject = new BehaviorSubject<string | null>(null);
  public error$ = this.errorSubject.asObservable();

  constructor(private payrollRunApi: PayrollRunApi) {}

  /**
   * Obtém o estado atual de carregamento
   */
  get isLoading(): boolean {
    return this.loadingSubject.value;
  }

  /**
   * Inicia o processamento da folha de pagamento.
   * Obtém o ID do utilizador automaticamente da sessão.
   *
   * @param payrollId ID do processamento de folha
   */
  startRun(payrollId: number): Observable<PayrollRunResponse> {
    const userId = Number(localStorage.getItem('user_id') || 0);

    if (!userId) {
      const errorMsg =
        'Utilizador não autenticado ou ID do utilizador em falta.';
      this.errorSubject.next(errorMsg);
      return throwError(() => new Error(errorMsg));
    }

    this.loadingSubject.next(true);
    this.errorSubject.next(null);

    return this.payrollRunApi.startPayrollRun(userId, payrollId).pipe(
      tap(() => {
        this.loadingSubject.next(false);
      }),
      catchError((err) => {
        this.loadingSubject.next(false);
        const errorMsg =
          err?.error?.message ||
          'Ocorreu um erro ao iniciar o processamento da folha de pagamento.';
        this.errorSubject.next(errorMsg);
        return throwError(() => err);
      }),
    );
  }

  /**
   * Limpa as mensagens de erro
   */
  clearError(): void {
    this.errorSubject.next(null);
  }
}
