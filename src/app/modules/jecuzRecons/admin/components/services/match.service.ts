import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Observable } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';

export interface FileUploadResponse {
  id: number;
  filename: string;
  fileRole: string;
  companyId: number;
  sourceSystem?: string;
  fileSize?: number;
  uploadedAt?: string;
}

export interface ContentUploadRequest {
  fileContent: string;
  filename?: string;
  companyId: number;
  fileRole: 'BANK_STATEMENT' | 'INTERNAL';
  sourceSystem?: string;
  fileFormat?: string;
}

@Injectable({ providedIn: 'root' })
export class MatchService {
  
  constructor(private api: ApiService) {}

  /**
   * Upload de ficheiro físico
   */
  uploadPhysicalFile(
    file: File, 
    companyId: number,
    fileRole: 'BANK_STATEMENT' | 'INTERNAL',
    sourceSystem: string = 'MATCH_COMPONENT'
  ): Observable<FileUploadResponse> {
    
    const formData = new FormData();
    formData.append('file', file);
    formData.append('companyId', companyId.toString());
    formData.append('fileRole', fileRole);
    formData.append('sourceSystem', sourceSystem);

    return this.api.post('files/upload', formData);
  }

  /**
   * Upload de conteúdo lógico (texto)
   */
  uploadLogicalContent(request: ContentUploadRequest): Observable<FileUploadResponse> {
    return this.api.post('files/upload/content', request);
  }

  /**
   * Disparar match automático
   */
  triggerAutomaticMatch(companyId: number): Observable<any> {
    return this.api.post(`/match/trigger/${companyId}`, {});
  }

  /**
   * Obter status do match
   */
  getMatchStatus(matchId: number): Observable<any> {
    return this.api.get(`/match/status/${matchId}`);
  }

  /**
   * Listar matches por empresa
   */
  getMatchesByCompany(companyId: number): Observable<any[]> {
    return this.api.get(`/match/company/${companyId}`);
  }

  /**
   * Obter detalhes de um match específico
   */
  getMatchDetails(matchId: number): Observable<any> {
    return this.api.get(`/match/${matchId}`);
  }

  /**
   * Validar extensão de ficheiro
   */
  validateFileExtension(filename: string, fileRole: 'BANK_STATEMENT' | 'INTERNAL'): boolean {
    const ext = this.getFileExtension(filename).toLowerCase();
    
    const internalExtensions = ['csv', 'xls', 'xlsx'];
    const bankExtensions = ['csv', 'xls', 'xlsx', 'xml', 'mt940', 'txt', 'pdf'];
    
    if (fileRole === 'INTERNAL') {
      return internalExtensions.includes(ext);
    } else {
      return bankExtensions.includes(ext);
    }
  }

  /**
   * Obter extensões permitidas por tipo
   */
  getAllowedExtensions(fileRole: 'BANK_STATEMENT' | 'INTERNAL'): string {
    if (fileRole === 'INTERNAL') {
      return '.csv,.xls,.xlsx';
    } else {
      return '.csv,.xls,.xlsx,.xml,.mt940,.txt,.pdf';
    }
  }

  /**
   * Extrair extensão do ficheiro
   */
  private getFileExtension(filename: string): string {
    const parts = filename.split('.');
    return parts.length > 1 ? parts.pop()! : '';
  }

  /**
   * Formatar tamanho de ficheiro
   */
  formatFileSize(bytes?: number): string {
    if (!bytes) return '';
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  }

  /**
   * Extrair mensagem de erro da resposta HTTP
   */
  extractErrorMessage(error: HttpErrorResponse): string {
    return error.error?.message || error.message || 'Erro desconhecido';
  }
}