import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '@environments/environment';

type HttpOptions = {
  headers?: HttpHeaders | Record<string, string | string[]>;
  params?: HttpParams | Record<string, string | number | boolean>;
};

@Injectable({
  providedIn: 'root',
})
export class AuthHttpService {
  private readonly baseUrl = environment.jaipApiUrl;

  constructor(private readonly http: HttpClient) {}

  get<T>(endpoint: string, options?: HttpOptions): Observable<T> {
    return this.http.get<T>(this.buildUrl(endpoint), options);
  }

  post<T>(
    endpoint: string,
    body: unknown,
    options?: HttpOptions,
  ): Observable<T> {
    return this.http.post<T>(this.buildUrl(endpoint), body, options);
  }

  private buildUrl(endpoint: string): string {
    return `${this.baseUrl}/${endpoint.replace(/^\/+/, '')}`;
  }
}
