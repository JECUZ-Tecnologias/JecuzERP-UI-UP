import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import {
  VacationRequest, VacationBalance, VacationPeriod,
  TeamVacation, CalendarVacation, Holiday
} from '../models/vacation.model';

@Injectable({ providedIn: 'root' })
export class VacationService {

  constructor() { }

  // ============ FÉRIAS PRÓPRIAS ============
  getMyVacations(): Observable<VacationRequest[]> {
    const data: VacationRequest[] = [
      { id: 1, type: 'vacation',  startDate: new Date('2026-12-20'), endDate: new Date('2026-12-31'), days: 10, status: 'approved', requestedAt: new Date('2026-09-01'), approvedBy: 'Eng.ª Maria Silva', approvedAt: new Date('2026-09-03'), reason: 'Férias de fim de ano' },
      { id: 2, type: 'vacation',  startDate: new Date('2026-08-10'), endDate: new Date('2026-08-20'), days: 10, status: 'approved', requestedAt: new Date('2026-07-01'), approvedBy: 'Eng.ª Maria Silva', approvedAt: new Date('2026-07-03'), reason: 'Férias de verão' },
      { id: 3, type: 'sick',      startDate: new Date('2026-09-16'), endDate: new Date('2026-09-16'), days: 1,  status: 'approved', requestedAt: new Date('2026-09-15'), approvedBy: 'Eng.ª Maria Silva', reason: 'Consulta médica' },
      { id: 4, type: 'other',     startDate: new Date('2026-07-15'), endDate: new Date('2026-07-15'), days: 1,  status: 'rejected', requestedAt: new Date('2026-07-10'), reason: 'Assunto pessoal' },
      { id: 5, type: 'bereavement', startDate: new Date('2026-05-02'), endDate: new Date('2026-05-04'), days: 3, status: 'approved', requestedAt: new Date('2026-05-01'), approvedBy: 'Eng.ª Maria Silva' },
      { id: 6, type: 'vacation',  startDate: new Date('2027-03-15'), endDate: new Date('2027-03-22'), days: 6,  status: 'pending', requestedAt: new Date('2026-09-20'), reason: 'Férias de primavera' }
    ];
    return of(data).pipe(delay(300));
  }

  // ============ SALDO ============
  getBalance(): Observable<VacationBalance> {
    const data: VacationBalance = {
      total: 22,
      used: 21,
      available: 10,
      pending: 6,
      carriedOver: 5,
      expiring: 3,
      expiresOn: new Date('2027-04-30')
    };
    return of(data).pipe(delay(300));
  }

  // ============ PERÍODOS DE MARCAÇÃO ============
  getVacationPeriods(): Observable<VacationPeriod[]> {
    const data: VacationPeriod[] = [
      { id: 1, label: 'Verão 2027',     startDate: new Date('2027-06-01'), endDate: new Date('2027-09-30'), status: 'open',       priority: 'normal' },
      { id: 2, label: 'Primavera 2027', startDate: new Date('2027-03-01'), endDate: new Date('2027-05-31'), status: 'open',       priority: 'high' },
      { id: 3, label: 'Inverno 2026/27', startDate: new Date('2026-12-01'), endDate: new Date('2027-02-28'), status: 'restricted', priority: 'high' }
    ];
    return of(data).pipe(delay(300));
  }

  // ============ FÉRIAS DA EQUIPA ============
  getTeamVacations(): Observable<TeamVacation[]> {
    const data: TeamVacation[] = [
      { id: 1, employeeName: 'Maria Silva',     employeeInitials: 'MS', department: 'TI', startDate: new Date('2026-10-05'), endDate: new Date('2026-10-12'), days: 8,  status: 'approved', photoUrl: 'https://randomuser.me/api/portraits/women/44.jpg' },
      { id: 2, employeeName: 'Pedro Costa',     employeeInitials: 'PC', department: 'TI', startDate: new Date('2026-10-15'), endDate: new Date('2026-10-20'), days: 6,  status: 'approved', photoUrl: 'https://randomuser.me/api/portraits/men/32.jpg' },
      { id: 3, employeeName: 'Ana Rodrigues',   employeeInitials: 'AR', department: 'TI', startDate: new Date('2026-11-02'), endDate: new Date('2026-11-06'), days: 5,  status: 'pending' },
      { id: 4, employeeName: 'Carlos Mendes',   employeeInitials: 'CM', department: 'TI', startDate: new Date('2026-11-10'), endDate: new Date('2026-11-20'), days: 11, status: 'approved', photoUrl: 'https://randomuser.me/api/portraits/men/45.jpg' },
      { id: 5, employeeName: 'Sofia Nunes',     employeeInitials: 'SN', department: 'TI', startDate: new Date('2026-12-22'), endDate: new Date('2027-01-02'), days: 10, status: 'pending' }
    ];
    return of(data).pipe(delay(300));
  }

  // ============ CALENDÁRIO ============
  getCalendarVacations(): Observable<CalendarVacation[]> {
    const data: CalendarVacation[] = [
      { date: new Date('2026-10-05'), employeeName: 'Maria Silva',   type: 'vacation', status: 'approved', isOwn: false },
      { date: new Date('2026-10-08'), employeeName: 'Maria Silva',   type: 'vacation', status: 'approved', isOwn: false },
      { date: new Date('2026-10-15'), employeeName: 'Pedro Costa',   type: 'vacation', status: 'approved', isOwn: false },
      { date: new Date('2026-10-20'), employeeName: 'Pedro Costa',   type: 'vacation', status: 'approved', isOwn: false },
      { date: new Date('2026-11-02'), employeeName: 'Ana Rodrigues', type: 'vacation', status: 'pending',  isOwn: false },
      { date: new Date('2026-11-15'), employeeName: 'João Ferreira', type: 'vacation', status: 'pending',  isOwn: true  },
      { date: new Date('2026-12-20'), employeeName: 'João Ferreira', type: 'vacation', status: 'approved', isOwn: true  },
      { date: new Date('2026-12-22'), employeeName: 'Sofia Nunes',   type: 'vacation', status: 'pending',  isOwn: false }
    ];
    return of(data).pipe(delay(300));
  }

  // ============ FERIADOS ============
  getHolidays(): Observable<Holiday[]> {
    const data: Holiday[] = [
      { date: new Date('2026-11-02'), name: 'Dia dos Finados',     type: 'national' },
      { date: new Date('2026-11-11'), name: 'Dia da Independência', type: 'national' },
      { date: new Date('2026-12-25'), name: 'Natal',                type: 'religious' },
      { date: new Date('2027-01-01'), name: 'Ano Novo',             type: 'national' }
    ];
    return of(data).pipe(delay(300));
  }

  // ============ LICENÇAS ============
  getLeaves(): Observable<VacationRequest[]> {
    const data: VacationRequest[] = [
      { id: 1, type: 'sick',        startDate: new Date('2026-09-16'), endDate: new Date('2026-09-16'), days: 1, status: 'approved', requestedAt: new Date('2026-09-15'), approvedBy: 'Eng.ª Maria Silva', reason: 'Consulta médica' },
      { id: 2, type: 'bereavement', startDate: new Date('2026-05-02'), endDate: new Date('2026-05-04'), days: 3, status: 'approved', requestedAt: new Date('2026-05-01'), approvedBy: 'Eng.ª Maria Silva', reason: 'Falecimento de familiar' },
      { id: 3, type: 'marriage',    startDate: new Date('2026-04-10'), endDate: new Date('2026-04-17'), days: 8, status: 'approved', requestedAt: new Date('2026-03-20'), approvedBy: 'Eng.ª Maria Silva', reason: 'Casamento' },
      { id: 4, type: 'sick',        startDate: new Date('2026-02-10'), endDate: new Date('2026-02-14'), days: 5, status: 'approved', requestedAt: new Date('2026-02-10'), approvedBy: 'Eng.ª Maria Silva', reason: 'Baixa médica' }
    ];
    return of(data).pipe(delay(300));
  }

  // ============ SUBMISSÃO ============
  submitVacationRequest(payload: any): Observable<{ success: boolean; message: string }> {
    return of({ success: true, message: 'Pedido de férias submetido com sucesso.' }).pipe(delay(700));
  }

  cancelVacation(id: number): Observable<{ success: boolean; message: string }> {
    return of({ success: true, message: 'Pedido cancelado com sucesso.' }).pipe(delay(500));
  }
}