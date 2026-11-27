import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { PayrollRunResponse } from '@core/models/payroll-run.model';

@Injectable({
  providedIn: 'root',
})
export class PayrollRunApi {
  private readonly endpoint = 'payroll/run';

  constructor(private readonly apiHttp: ApiHttpService) {}

  /**
   * Inicia o processamento da folha de pagamento.
   *
   * @param userId ID do utilizador que executa a ação.
   * @param payrollId ID do processamento de folha.
   */
  startPayrollRun(
    userId: number,
    payrollId: number,
  ): Observable<PayrollRunResponse> {
    const endpoint = `${this.endpoint}/user/${userId}/payroll/${payrollId}/start`;

    return this.apiHttp.postTo<PayrollRunResponse>('HCM', endpoint, {});
  }
}
