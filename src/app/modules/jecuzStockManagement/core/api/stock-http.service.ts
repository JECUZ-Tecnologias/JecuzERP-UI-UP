import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import {
  Observable,
  map,
  catchError,
  throwError,
  of,
  switchMap,
  tap,
  finalize,
  shareReplay,
} from 'rxjs';
import { environment } from '@environments/environment';
import { TokenStorageService } from '../../../../core/services/token-storage.service';
import {
  ApiResponse,
  PageResponse,
  PageRequestParams,
} from '../models/api-response.model';

export interface StockHttpOptions {
  headers?: HttpHeaders | Record<string, string | string[]>;
  params?: HttpParams | Record<string, any>;
}

@Injectable({
  providedIn: 'root',
})
export class StockHttpService {
  private readonly http = inject(HttpClient);
  private readonly tokenStorage = inject(TokenStorageService);

  private readonly baseUrl = environment.stkmApiUrl.replace(/\/+$/, '');

  private propagatedToken: string | null = null;
  private propagateSession$?: Observable<any>;

  /**
   * Constrói a URL completa para o endpoint do Stock Manager
   */
  buildUrl(endpoint: string): string {
    if (endpoint.startsWith('http://') || endpoint.startsWith('https://')) {
      return endpoint;
    }
    let cleanEndpoint = endpoint.replace(/^\/+/, '').replace(/\/+$/, '');
    if (this.baseUrl.endsWith('/api') && cleanEndpoint.startsWith('api/')) {
      cleanEndpoint = cleanEndpoint.substring(4);
    }
    return `${this.baseUrl}/${cleanEndpoint}`;
  }

  /**
   * Obtém os headers padrões com Authorization Bearer do token ativo
   */
  private getHeaders(customHeaders?: HttpHeaders | Record<string, string | string[]>): HttpHeaders {
    let headers = customHeaders instanceof HttpHeaders
      ? customHeaders
      : new HttpHeaders(customHeaders || {});

    const token = this.tokenStorage.accessToken;
    if (token && !headers.has('Authorization')) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }

    if (!headers.has('Accept')) {
      headers = headers.set('Accept', 'application/json, */*');
    }

    return headers;
  }

  /**
   * Propaga a sessão de autenticação para o backend do Stock Management (stkm).
   * O access token é passado no header Authorization Bearer via método POST.
   */
  propagateSession(): Observable<any> {
    const url = this.buildUrl('auth/propagate-session');
    const headers = this.getHeaders();

    return this.http.post<any>(url, {}, { headers });
  }

  /**
   * Garante que a sessão foi propagada para o backend stkm antes de executar requisições
   */
  ensureSession(): Observable<any> {
    const token = this.tokenStorage.accessToken;
    if (!token) {
      return of(null);
    }

    if (this.propagatedToken === token) {
      return of(null);
    }

    if (!this.propagateSession$) {
      this.propagateSession$ = this.propagateSession().pipe(
        tap(() => {
          this.propagatedToken = token;
        }),
        catchError(() => {
          // Marca o token para evitar loop de falhas contínuas e prosseguir com as chamadas
          this.propagatedToken = token;
          return of(null);
        }),
        finalize(() => {
          this.propagateSession$ = undefined;
        }),
        shareReplay(1)
      );
    }

    return this.propagateSession$;
  }

  /**
   * Limpa o estado da sessão propagada (útil ao deslogar)
   */
  clearSession(): void {
    this.propagatedToken = null;
    this.propagateSession$ = undefined;
  }

  /**
   * Constrói HttpParams a partir de filtros e paginação
   */
  buildParams(params?: PageRequestParams | Record<string, any>): HttpParams {
    let httpParams = new HttpParams();
    if (!params) return httpParams;

    Object.keys(params).forEach((key) => {
      const value = params[key];
      if (value !== undefined && value !== null && value !== '') {
        if (key === 'sort') {
          if (Array.isArray(value)) {
            value.forEach((s) => {
              httpParams = httpParams.append('sort', String(s));
            });
          } else {
            httpParams = httpParams.append('sort', String(value));
          }
        } else {
          httpParams = httpParams.append(key, String(value));
        }
      }
    });

    return httpParams;
  }

  // Valores temporários hardcoded para rotas POST
  readonly hardcodedTenantId = 1;
  readonly hardcodedTenantUuid = '461F0115-E647-4247-8775-E98245368976';

  /**
   * Extrai tenantId do token atual caso disponível
   */
  getTenantId(): number | undefined {
    try {
      const payload = this.tokenStorage.decodeAccessToken() as any;
      if (payload?.tenantId) return Number(payload.tenantId);
      if (payload?.tenant) return Number(payload.tenant);
      const localTenant = localStorage.getItem('tenant_id');
      if (localTenant) return Number(localTenant);
    } catch {
      // Ignora erro de parsing
    }
    return this.hardcodedTenantId;
  }

  /**
   * Extrai tenantUuid do token atual caso disponível
   */
  getTenantUuid(): string | undefined {
    try {
      const payload = this.tokenStorage.decodeAccessToken() as any;
      if (payload?.tenantUuid) return String(payload.tenantUuid);
      const localUuid = localStorage.getItem('tenant_uuid');
      if (localUuid) return localUuid;
    } catch {
      // Ignora erro de parsing
    }
    return this.hardcodedTenantUuid;
  }

  /**
   * Preenche automaticamente tenantId e tenantUuid em payloads de criação/edição.
   * Para rotas POST (isPost = true):
   * - 'id' não é enviado nas rotas POST (removido do payload se existir).
   * - tenantId e tenantUuid são forçados como hardcoded (1 e "461F0115-E647-4247-8775-E98245368976").
   */
  enrichPayload<T extends Record<string, any>>(payload: T, isPost: boolean = false): T {
    if (!payload || typeof payload !== 'object' || (typeof FormData !== 'undefined' && payload instanceof FormData)) {
      return payload;
    }

    if (Array.isArray(payload)) {
      return payload.map((item) => this.enrichPayload(item, isPost)) as unknown as T;
    }

    const copy: Record<string, any> = { ...payload };

    if (isPost) {
      delete copy['id'];
      delete copy['Id'];
      delete copy['ID'];

      copy['tenantId'] = this.hardcodedTenantId;
      copy['tenantUuid'] = this.hardcodedTenantUuid;
    } else {
      const tenantId = this.getTenantId();
      const tenantUuid = this.getTenantUuid();

      if (copy['tenantId'] === undefined && tenantId !== undefined) {
        copy['tenantId'] = tenantId;
      }
      if (copy['tenantUuid'] === undefined && tenantUuid !== undefined) {
        copy['tenantUuid'] = tenantUuid;
      }
    }

    return copy as T;
  }

  /**
   * Desembrulha respostas paginadas da API
   */
  unwrapPage<T>(res: unknown): PageResponse<T> {
    if (!res) {
      return {
        content: [],
        totalPages: 0,
        totalElements: 0,
        size: 10,
        number: 0,
        empty: true,
      };
    }

    const raw = res as Record<string, any>;
    const target = raw['data'] ?? raw;

    if (target && typeof target === 'object' && Array.isArray(target['content'])) {
      return target as PageResponse<T>;
    }

    if (Array.isArray(target)) {
      return {
        content: target as T[],
        totalPages: 1,
        totalElements: target.length,
        size: target.length,
        number: 0,
        empty: target.length === 0,
      };
    }

    if (target && typeof target === 'object' && Array.isArray(target['items'])) {
      return {
        content: target['items'] as T[],
        totalPages: target['totalPages'] || 1,
        totalElements: target['totalElements'] || target['items'].length,
        size: target['size'] || target['items'].length,
        number: target['number'] || 0,
        empty: target['items'].length === 0,
      };
    }

    return {
      content: [],
      totalPages: 0,
      totalElements: 0,
      size: 10,
      number: 0,
      empty: true,
    };
  }

  /**
   * Desembrulha resposta individual da API
   */
  unwrapOne<T>(res: unknown): T {
    if (res === null || res === undefined) {
      return null as T;
    }

    const raw = res as Record<string, any>;
    if (typeof raw === 'object' && 'data' in raw) {
      return raw['data'] as T;
    }

    return res as T;
  }

  // ---------------------------------------------------------------------------
  // Métodos HTTP principais
  // ---------------------------------------------------------------------------

  /**
   * GET para listagens paginadas
   */
  getPage<T>(endpoint: string, params?: PageRequestParams): Observable<PageResponse<T>> {
    return this.ensureSession().pipe(
      switchMap(() => {
        const url = this.buildUrl(endpoint);
        const headers = this.getHeaders();
        const httpParams = this.buildParams(params);

        return this.http
          .get<unknown>(url, { headers, params: httpParams })
          .pipe(map((res) => this.unwrapPage<T>(res)));
      })
    );
  }

  /**
   * GET com retorno cru de ApiResponse (para acessar metadata e mensagens)
   */
  getRaw<T>(endpoint: string, params?: PageRequestParams): Observable<ApiResponse<T>> {
    return this.ensureSession().pipe(
      switchMap(() => {
        const url = this.buildUrl(endpoint);
        const headers = this.getHeaders();
        const httpParams = this.buildParams(params);

        return this.http.get<ApiResponse<T>>(url, { headers, params: httpParams });
      })
    );
  }

  /**
   * GET por ID
   */
  getById<T>(endpoint: string, id: number | string): Observable<T> {
    return this.ensureSession().pipe(
      switchMap(() => {
        const url = `${this.buildUrl(endpoint)}/${id}`;
        const headers = this.getHeaders();

        return this.http
          .get<unknown>(url, { headers })
          .pipe(map((res) => this.unwrapOne<T>(res)));
      })
    );
  }

  /**
   * POST para criação de registro
   */
  post<T>(endpoint: string, data: any): Observable<T> {
    return this.ensureSession().pipe(
      switchMap(() => {
        const url = this.buildUrl(endpoint);
        const headers = this.getHeaders();
        const payload = this.enrichPayload(data, true);

        return this.http
          .post<unknown>(url, payload, { headers })
          .pipe(map((res) => this.unwrapOne<T>(res)));
      })
    );
  }

  /**
   * PUT para atualização de registro
   */
  put<T>(endpoint: string, id: number | string, data: any): Observable<T> {
    return this.ensureSession().pipe(
      switchMap(() => {
        const url = `${this.buildUrl(endpoint)}/${id}`;
        const headers = this.getHeaders();
        const payload = this.enrichPayload(data, false);

        return this.http
          .put<unknown>(url, payload, { headers })
          .pipe(map((res) => this.unwrapOne<T>(res)));
      })
    );
  }

  /**
   * DELETE de registro por ID
   */
  delete<T = any>(endpoint: string, id: number | string): Observable<T> {
    return this.ensureSession().pipe(
      switchMap(() => {
        const url = `${this.buildUrl(endpoint)}/${id}`;
        const headers = this.getHeaders();

        return this.http
          .delete<unknown>(url, { headers })
          .pipe(map((res) => this.unwrapOne<T>(res)));
      })
    );
  }
}
