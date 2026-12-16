import { Observable } from 'rxjs';
import { StockHttpService } from './stock-http.service';
import {
  ApiResponse,
  PageResponse,
  PageRequestParams,
} from '../models/api-response.model';

export abstract class GenericStockApi<T, TReq = Partial<T>> {
  protected abstract readonly endpoint: string;

  constructor(protected readonly http: StockHttpService) {}

  getAll(params?: PageRequestParams): Observable<PageResponse<T>> {
    return this.http.getPage<T>(this.endpoint, params);
  }

  getAllRaw(params?: PageRequestParams): Observable<ApiResponse<PageResponse<T>>> {
    return this.http.getRaw<PageResponse<T>>(this.endpoint, params);
  }

  getById(id: number | string): Observable<T> {
    return this.http.getById<T>(this.endpoint, id);
  }

  create(data: TReq): Observable<T> {
    return this.http.post<T>(this.endpoint, data);
  }

  update(id: number | string, data: TReq): Observable<T> {
    return this.http.put<T>(this.endpoint, id, data);
  }

  delete(id: number | string): Observable<any> {
    return this.http.delete(this.endpoint, id);
  }
}
