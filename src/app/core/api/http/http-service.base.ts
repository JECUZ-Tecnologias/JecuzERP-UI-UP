import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface HttpOptions {
  headers?: HttpHeaders | Record<string, string | string[]>;
  params?:
    | HttpParams
    | Record<
        string,
        string | number | boolean | readonly (string | number | boolean)[]
      >;
}

export abstract class HttpService {
  protected abstract baseUrl: string;

  constructor(protected readonly http: HttpClient) {}

  protected buildUrl(endpoint: string): string {
    return `${this.baseUrl.replace(/\/$/, '')}/${endpoint.replace(/^\//, '')}`;
  }

  protected unwrapOne<T>(res: unknown): T {
    if (res == null) {
      return null as T;
    }

    if (Array.isArray(res)) {
      return (res.length > 0 ? res[0] : null) as T;
    }

    if (typeof res !== 'object') {
      return res as T;
    }

    const response = res as Record<string, unknown>;

    const payload =
      'data' in response
        ? response['data']
        : 'content' in response
          ? response['content']
          : res;

    if (Array.isArray(payload)) {
      return (payload.length > 0 ? payload[0] : null) as T;
    }

    if (
      typeof payload === 'object' &&
      payload !== null &&
      'content' in payload
    ) {
      const content = (payload as Record<string, unknown>)['content'];

      if (Array.isArray(content)) {
        return (content.length > 0 ? content[0] : null) as T;
      }
    }

    return payload as T;
  }

  protected unwrapMany<T>(res: unknown): T[] {
    if (res == null) {
      return [];
    }

    if (Array.isArray(res)) {
      return res as T[];
    }

    if (typeof res !== 'object') {
      return [];
    }

    const response = res as Record<string, unknown>;

    if ('data' in response) {
      return this.unwrapMany<T>(response['data']);
    }

    if (Array.isArray(response['content'])) {
      return response['content'] as T[];
    }

    return [res as T];
  }

  get<T>(endpoint: string, options?: HttpOptions): Observable<T[]> {
    return this.http
      .get<unknown>(this.buildUrl(endpoint), options)
      .pipe(map((res) => this.unwrapMany<T>(res)));
  }

  getById<T>(
    endpoint: string,
    id: string | number,
    options?: HttpOptions,
  ): Observable<T> {
    return this.http
      .get<unknown>(`${this.buildUrl(endpoint)}/${id}`, options)
      .pipe(map((res) => this.unwrapOne<T>(res)));
  }

  post<T>(
    endpoint: string,
    data: unknown,
    options?: HttpOptions,
  ): Observable<T> {
    return this.http
      .post<unknown>(this.buildUrl(endpoint), data, options)
      .pipe(map((res) => this.unwrapOne<T>(res)));
  }

  put<T>(
    endpoint: string,
    data: unknown,
    options?: HttpOptions,
  ): Observable<T> {
    return this.http
      .put<unknown>(this.buildUrl(endpoint), data, options)
      .pipe(map((res) => this.unwrapOne<T>(res)));
  }

  patch<T>(
    endpoint: string,
    data: unknown,
    options?: HttpOptions,
  ): Observable<T> {
    return this.http
      .patch<unknown>(this.buildUrl(endpoint), data, options)
      .pipe(map((res) => this.unwrapOne<T>(res)));
  }

  delete<T>(endpoint: string, options?: HttpOptions): Observable<T> {
    return this.http
      .delete<unknown>(this.buildUrl(endpoint), options)
      .pipe(map((res) => this.unwrapOne<T>(res)));
  }

  putById<T>(
    endpoint: string,
    id: string | number,
    data: unknown,
    options?: HttpOptions,
  ): Observable<T> {
    return this.http
      .put<unknown>(`${this.buildUrl(endpoint)}/${id}`, data, options)
      .pipe(map((res) => this.unwrapOne<T>(res)));
  }

  patchById<T>(
    endpoint: string,
    id: string | number,
    data: unknown,
    options?: HttpOptions,
  ): Observable<T> {
    return this.http
      .patch<unknown>(`${this.buildUrl(endpoint)}/${id}`, data, options)
      .pipe(map((res) => this.unwrapOne<T>(res)));
  }

  deleteById<T>(
    endpoint: string,
    id: string | number,
    options?: HttpOptions,
  ): Observable<T> {
    return this.http
      .delete<unknown>(`${this.buildUrl(endpoint)}/${id}`, options)
      .pipe(map((res) => this.unwrapOne<T>(res)));
  }
}
