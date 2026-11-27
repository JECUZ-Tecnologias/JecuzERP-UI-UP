import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import { environment } from '@environments/environment';
import { HttpOptions, HttpService } from './http-service.base';

export type ApiTarget = 'JAIP' | 'HCM';

@Injectable({
  providedIn: 'root',
})
export class ApiHttpService extends HttpService {
  protected baseUrl = '';

  constructor(http: HttpClient) {
    super(http);
  }

  private getBaseUrl(target: ApiTarget): string {
    return target === 'JAIP' ? environment.jaipApiUrl : environment.hcmApiUrl;
  }

  private buildApiUrl(target: ApiTarget, endpoint: string): string {
    const baseUrl = this.getBaseUrl(target);

    return `${baseUrl.replace(/\/$/, '')}/${endpoint.replace(/^\//, '')}`;
  }

  getFrom<T>(
    target: ApiTarget,
    endpoint: string,
    options?: HttpOptions,
  ): Observable<T[]> {
    return this.http
      .get<unknown>(this.buildApiUrl(target, endpoint), options)
      .pipe(map((res) => this.unwrapMany<T>(res)));
  }

  getByIdFrom<T>(
    target: ApiTarget,
    endpoint: string,
    id: string | number,
    options?: HttpOptions,
  ): Observable<T> {
    return this.http
      .get<unknown>(`${this.buildApiUrl(target, endpoint)}/${id}`, options)
      .pipe(map((res) => this.unwrapOne<T>(res)));
  }

  postTo<T>(
    target: ApiTarget,
    endpoint: string,
    data: unknown,
    options?: HttpOptions,
  ): Observable<T> {
    return this.http
      .post<unknown>(this.buildApiUrl(target, endpoint), data, options)
      .pipe(map((res) => this.unwrapOne<T>(res)));
  }

  putTo<T>(
    target: ApiTarget,
    endpoint: string,
    data: unknown,
    options?: HttpOptions,
  ): Observable<T> {
    return this.http
      .put<unknown>(this.buildApiUrl(target, endpoint), data, options)
      .pipe(map((res) => this.unwrapOne<T>(res)));
  }

  getOneFrom<T>(
    target: ApiTarget,
    endpoint: string,
    options?: HttpOptions,
  ): Observable<T> {
    return this.http
      .get<unknown>(this.buildApiUrl(target, endpoint), options)
      .pipe(map((res) => this.unwrapOne<T>(res)));
  }

  deleteFrom<T>(
    target: ApiTarget,
    endpoint: string,
    options?: HttpOptions,
  ): Observable<T> {
    return this.http
      .delete<unknown>(this.buildApiUrl(target, endpoint), options)
      .pipe(map((res) => this.unwrapOne<T>(res)));
  }
}
