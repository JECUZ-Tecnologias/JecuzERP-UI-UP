import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private apiUrl = 'http://10.20.30.20:8082/recon/api/recons';

  constructor(private http: HttpClient) {}

  get(endpoint: string, params?: any, headers?: any): Observable<any> {
    let httpParams = new HttpParams();
    if (params) {
      Object.keys(params).forEach((key) => {
        httpParams = httpParams.set(key, params[key]);
      });
    }

    let httpHeaders = new HttpHeaders(headers || {});
    return this.http.get(`${this.apiUrl}/${endpoint}`, {
      headers: httpHeaders,
      params: httpParams,
    });
  }

  post(endpoint: string, data: any, headers?: any): Observable<any> {
    const httpHeaders = new HttpHeaders(headers || {});
    return this.http.post(`${this.apiUrl}/${endpoint}`, data, {
      headers: httpHeaders,
    });
  }

  put(endpoint: string, data: any, headers?: any): Observable<any> {
    const httpHeaders = new HttpHeaders(headers || {});
    return this.http.put(`${this.apiUrl}/${endpoint}`, data, {
      headers: httpHeaders,
    });
  }

  delete(endpoint: string, params?: any, headers?: any): Observable<any> {
    let httpParams = new HttpParams();
    if (params) {
      Object.keys(params).forEach((key) => {
        httpParams = httpParams.set(key, params[key]);
      });
    }

    const httpHeaders = new HttpHeaders(headers || {});
    return this.http.delete(`${this.apiUrl}/${endpoint}`, {
      headers: httpHeaders,
      params: httpParams,
    });
  }

  uploadFile(endpoint: string, formData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/${endpoint}`, formData, {
      observe: 'events',
      reportProgress: true,
    });
  }

  uploadFileSimple(endpoint: string, formData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/${endpoint}`, formData);
  }
}
