import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { DashboardSummary } from '../models/dashboard-summary.model';
import { PortalEvent } from '../models/event.model';
import { PortalRequest } from '../models/request.model';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  getDashboardData() {
    throw new Error('Method not implemented.');
  }
  private summary: DashboardSummary[] = [
    { label: 'Saldo de Férias', value: '172 dias', icon: 'bi bi-calendar-check', color: 'blue' },
    { label: 'Próximo Pagamento', value: '25/08/2026', icon: 'bi bi-cash-stack', color: 'green' },
    { label: 'Documentos Pendentes', value: '2', icon: 'bi bi-file-earmark-x', color: 'orange' },
    { label: 'Solicitações Ativas', value: '1', icon: 'bi bi-chat-left-text', color: 'purple' },
  ];

  private events: PortalEvent[] = [
    { title: 'Reunião de equipa', date: '26/08/2026', icon: 'bi bi-people' },
    { title: 'Fim do prazo de avaliação', date: '31/08/2026', icon: 'bi bi-clipboard-check' },
  ];

  private requests: PortalRequest[] = [
    { type: 'Férias', date: '20/08/2026', status: 'Em aprovação', badge: 'warning' },
    { type: 'Documento', date: '18/08/2026', status: 'Concluído', badge: 'success' },
  ];

  getSummaryCards(): Observable<DashboardSummary[]> { return of(this.summary); }
  getUpcomingEvents(): Observable<PortalEvent[]> { return of(this.events); }
  getRecentRequests(): Observable<PortalRequest[]> { return of(this.requests); }
}
