import { BehaviorSubject, Observable, catchError, finalize, tap, throwError } from 'rxjs';
import { GenericStockApi } from '../api/generic-stock.api';
import { PageResponse, PageRequestParams } from '../models/api-response.model';

export abstract class GenericStockService<T extends { id?: number | string }, TReq = Partial<T>> {
  protected itemsSubject = new BehaviorSubject<T[]>([]);
  public items$ = this.itemsSubject.asObservable();

  protected totalElementsSubject = new BehaviorSubject<number>(0);
  public totalElements$ = this.totalElementsSubject.asObservable();

  protected totalPagesSubject = new BehaviorSubject<number>(0);
  public totalPages$ = this.totalPagesSubject.asObservable();

  protected loadingSubject = new BehaviorSubject<boolean>(false);
  public loading$ = this.loadingSubject.asObservable();

  constructor(protected readonly api: GenericStockApi<T, TReq>) {}

  /**
   * Retorna os itens atuais em memória
   */
  get currentItems(): T[] {
    return this.itemsSubject.getValue();
  }

  /**
   * Carrega lista paginada e atualiza os observables de estado
   */
  load(params?: PageRequestParams): Observable<PageResponse<T>> {
    this.loadingSubject.next(true);

    return this.api.getAll(params).pipe(
      tap((res) => {
        this.itemsSubject.next(res.content || []);
        this.totalElementsSubject.next(res.totalElements || 0);
        this.totalPagesSubject.next(res.totalPages || 0);
      }),
      finalize(() => this.loadingSubject.next(false)),
      catchError((err) => {
        this.loadingSubject.next(false);
        return throwError(() => err);
      })
    );
  }

  /**
   * Busca registro por ID
   */
  getById(id: number | string): Observable<T> {
    return this.api.getById(id);
  }

  /**
   * Cria ou atualiza com base na presença de `id`.
   * Para criação (POST), o `id` não é passado na requisição.
   */
  save(item: TReq & { id?: number | string }): Observable<T> {
    const isUpdate = item.id !== undefined && item.id !== null && item.id !== '';
    if (isUpdate) {
      return this.api.update(item.id!, item).pipe(
        tap((saved) => {
          const current = this.itemsSubject.getValue();
          const index = current.findIndex((x) => x.id === item.id);
          if (index !== -1) {
            const updated = [...current];
            updated[index] = saved;
            this.itemsSubject.next(updated);
          }
        })
      );
    }

    // Para rotas de criação (POST), não passamos o id
    const { id, ...createPayload } = item as any;
    return this.api.create(createPayload).pipe(
      tap((saved) => {
        const current = this.itemsSubject.getValue();
        this.itemsSubject.next([saved, ...current]);
        this.totalElementsSubject.next(this.totalElementsSubject.getValue() + 1);
      })
    );
  }

  /**
   * Remove registro por ID
   */
  delete(id: number | string): Observable<any> {
    return this.api.delete(id).pipe(
      tap(() => {
        const current = this.itemsSubject.getValue();
        this.itemsSubject.next(current.filter((x) => x.id !== id));
        const total = Math.max(0, this.totalElementsSubject.getValue() - 1);
        this.totalElementsSubject.next(total);
      })
    );
  }
}
