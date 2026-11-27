import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Observable } from 'rxjs';

export interface ReconciledItemDTO {
  matchId: number;
  matchType: string;
  matchSubtype?: string;
  matchScore?: number;
  matchConfidence?: string;
  reconciledAt: string;
  amountMatched?: number;
  amountDifference?: number;
  notes?: string;
  
  // Dados da transação interna
  internalTransactionId?: number;
  internalReference?: string;
  internalAmount?: number;
  internalCurrency?: string;
  internalDescription?: string;
  internalFile?: string;
  
  // Dados da transação externa
  externalEntryId?: number;
  bankReference?: string;
  externalAmount?: number;
  externalCurrency?: string;
  externalDescription?: string;
  externalFile?: string;
}

export interface ReconciliationStatsDTO {
  companyId: number;
  companyName: string;
  totalMatches: number;
  perfectMatches: number;
  feeMatches: number;
  partialMatches: number;
  splitMatches: number;
  mergeMatches: number;
  totalAmountMatched: number;
  recentMatches: ReconciledItemDTO[];
}

@Injectable({
  providedIn: 'root'
})
export class ReconciledItemsService {
  private baseEndpoint = 'reconciled';

  constructor(private apiService: ApiService) {}


  getByCompany(companyId: number): Observable<ReconciledItemDTO[]> {
    return this.apiService.get(`${this.baseEndpoint}/company/${companyId}`);
  }


  getByPeriod(start: string, end: string): Observable<ReconciledItemDTO[]> {
    return this.apiService.get(`${this.baseEndpoint}/period`, { start, end });
  }

  getByMatchType(matchType: string): Observable<ReconciledItemDTO[]> {
    return this.apiService.get(`${this.baseEndpoint}/type/${matchType}`);
  }


  getById(matchId: number): Observable<ReconciledItemDTO> {
    return this.apiService.get(`${this.baseEndpoint}/${matchId}`);
  }


  getStats(companyId: number): Observable<ReconciliationStatsDTO> {
    return this.apiService.get(`${this.baseEndpoint}/stats/${companyId}`);
  }


  getByInternalTransaction(internalId: number): Observable<ReconciledItemDTO[]> {
    return this.apiService.get(`${this.baseEndpoint}/internal/${internalId}`);
  }


  getByExternalEntry(externalId: number): Observable<ReconciledItemDTO[]> {
    return this.apiService.get(`${this.baseEndpoint}/external/${externalId}`);
  }

  getByFile(fileId: number): Observable<ReconciledItemDTO[]> {
    return this.apiService.get(`${this.baseEndpoint}/file/${fileId}`);
  }
}