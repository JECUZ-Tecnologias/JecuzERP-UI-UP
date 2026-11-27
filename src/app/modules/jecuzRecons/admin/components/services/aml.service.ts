import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Observable } from 'rxjs';

export interface AmlTransaction {
  canonicalTransactionId: number;
  companyId: number;
  companyName: string;
  createdAt: string;
  flags: string;
  id: number;
  riskScore: number;
  status: string;
  transactionAmount: number;
  transactionCurrency: string;
  transactionDate: string;
  transactionDescription: string;
  transactionDirection: string;
  updatedAt: string;
}

@Injectable({ providedIn: 'root' })
export class AmlService {
  
  constructor(private api: ApiService) {}

  /**
   * GET /api/recons/aml/cases
   * Listar todas as transações AML
   */
  getAllTransactions(): Observable<AmlTransaction[]> {
    return this.api.get('/api/recons/aml/cases');
  }

  /**
   * GET /api/recons/aml/cases/company/{companyId}
   * Listar transações AML por empresa
   */
  getTransactionsByCompany(companyId: number): Observable<AmlTransaction[]> {
    return this.api.get(`/api/recons/aml/cases/company/${companyId}`);
  }
}