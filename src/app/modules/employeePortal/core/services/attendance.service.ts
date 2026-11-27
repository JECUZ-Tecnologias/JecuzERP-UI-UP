import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, delay } from 'rxjs';
import {
  TimeRecord, TodayClock, Schedule, Fault, Absence,
  BankMovement, HourBankBalance, AttendanceSummary
} from '../models/attendance.model';

@Injectable({ providedIn: 'root' })
export class AttendanceService {

  private today$ = new BehaviorSubject<TodayClock>({
    clockIn: '08:05',
    intervalStart: '12:30',
    intervalEnd: '13:30',
    workedMinutes: 260
  });

  getTodayClock(): Observable<TodayClock> {
    return this.today$.asObservable();
  }

  registerClockIn(time: string): void {
    this.today$.next({ ...this.today$.value, clockIn: time });
  }

  registerClockOut(time: string): void {
    this.today$.next({ ...this.today$.value, clockOut: time });
  }

  registerIntervalStart(time: string): void {
    this.today$.next({ ...this.today$.value, intervalStart: time });
  }

  registerIntervalEnd(time: string): void {
    this.today$.next({ ...this.today$.value, intervalEnd: time });
  }

  getMonthRecords(): Observable<TimeRecord[]> {
    const data: TimeRecord[] = [
      { id: 1,  date: new Date('2026-09-01'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      { id: 2,  date: new Date('2026-09-02'), clockIn: '08:05', clockOut: '17:15', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.2, overtime: 0.2, status: 'present' },
      { id: 3,  date: new Date('2026-09-03'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      { id: 4,  date: new Date('2026-09-04'), clockIn: '08:10', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 7.9, overtime: 0,   status: 'late', notes: '10 min atraso' },
      { id: 5,  date: new Date('2026-09-05'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      { id: 6,  date: new Date('2026-09-08'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      { id: 7,  date: new Date('2026-09-09'), clockIn: '',      clockOut: '',      workedHours: 0,   overtime: 0,   status: 'absent', notes: 'Falta por justificar' },
      { id: 8,  date: new Date('2026-09-10'), clockIn: '08:00', clockOut: '17:30', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.5, overtime: 0.5, status: 'present' },
      { id: 9,  date: new Date('2026-09-11'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      { id: 10, date: new Date('2026-09-12'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      { id: 11, date: new Date('2026-09-15'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      { id: 12, date: new Date('2026-09-16'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'justified', notes: 'Consulta médica' },
      { id: 13, date: new Date('2026-09-17'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      { id: 14, date: new Date('2026-09-18'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      { id: 15, date: new Date('2026-09-19'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      { id: 16, date: new Date('2026-09-22'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      { id: 17, date: new Date('2026-09-23'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' }
    ];
    return of(data).pipe(delay(300));
  }

  getSummary(): Observable<AttendanceSummary> {
    const data: AttendanceSummary = {
      month: 'setembro 2026',
      presentDays: 15,
      absentDays: 1,
      lateDays: 1,
      justifiedDays: 1,
      totalWorkedHours: 130.5,
      totalOvertimeHours: 0.7,
      attendanceRate: 93.7
    };
    return of(data).pipe(delay(300));
  }

  getSchedules(): Observable<Schedule[]> {
    const data: Schedule[] = [
      {
        id: 1,
        name: 'Horário Padrão — TI',
        type: 'fixed',
        startTime: '08:00',
        endTime: '17:00',
        intervalMinutes: 60,
        weeklyHours: 40,
        workDays: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex'],
        effectiveFrom: new Date('2024-01-01')
      }
    ];
    return of(data).pipe(delay(300));
  }

  getFaults(): Observable<Fault[]> {
    const data: Fault[] = [
      { id: 1, date: new Date('2026-09-09'), type: 'full-absence', minutes: 480, status: 'pending', proofAttached: false },
      { id: 2, date: new Date('2026-09-04'), type: 'delay',        minutes: 10,  status: 'pending', proofAttached: false },
      { id: 3, date: new Date('2026-08-22'), type: 'delay',        minutes: 15,  status: 'justified', justification: 'Trânsito intenso', proofAttached: true },
      { id: 4, date: new Date('2026-08-15'), type: 'early-exit',   minutes: 60,  status: 'justified', justification: 'Consulta médica', proofAttached: true },
      { id: 5, date: new Date('2026-07-10'), type: 'full-absence', minutes: 480, status: 'unjustified', proofAttached: false }
    ];
    return of(data).pipe(delay(300));
  }

  getAbsences(): Observable<Absence[]> {
    const data: Absence[] = [
      { id: 1, type: 'vacation',    startDate: new Date('2026-12-20'), endDate: new Date('2026-12-31'), days: 10, status: 'approved', requestedAt: new Date('2026-09-01'), approvedBy: 'Eng.ª Maria Silva' },
      { id: 2, type: 'sick',        startDate: new Date('2026-09-16'), endDate: new Date('2026-09-16'), days: 1,  status: 'approved', requestedAt: new Date('2026-09-15'), reason: 'Consulta médica', approvedBy: 'Eng.ª Maria Silva' },
      { id: 3, type: 'vacation',    startDate: new Date('2026-08-10'), endDate: new Date('2026-08-20'), days: 10, status: 'approved', requestedAt: new Date('2026-07-01'), approvedBy: 'Eng.ª Maria Silva' },
      { id: 4, type: 'other',       startDate: new Date('2026-07-15'), endDate: new Date('2026-07-15'), days: 1,  status: 'rejected', requestedAt: new Date('2026-07-10'), reason: 'Assunto pessoal' },
      { id: 5, type: 'bereavement', startDate: new Date('2026-05-02'), endDate: new Date('2026-05-04'), days: 3,  status: 'approved', requestedAt: new Date('2026-05-01'), approvedBy: 'Eng.ª Maria Silva' }
    ];
    return of(data).pipe(delay(300));
  }

  getHourBankBalance(): Observable<HourBankBalance> {
    const data: HourBankBalance = {
      currentBalance: 12.5,
      totalCredits: 28.5,
      totalDebits: 16.0,
      lastMovement: new Date('2026-09-10'),
      limit: 40
    };
    return of(data).pipe(delay(300));
  }

  getBankMovements(): Observable<BankMovement[]> {
    const data: BankMovement[] = [
      { id: 1, date: new Date('2026-09-10'), type: 'credit', hours: 0.5,  reason: 'Horas extra — fecho de projeto', balanceAfter: 12.5 },
      { id: 2, date: new Date('2026-09-03'), type: 'debit',  hours: 2.0,  reason: 'Compensação — saída antecipada', balanceAfter: 12.0 },
      { id: 3, date: new Date('2026-08-28'), type: 'credit', hours: 4.0,  reason: 'Trabalho em fim de semana', balanceAfter: 14.0 },
      { id: 4, date: new Date('2026-08-20'), type: 'debit',  hours: 8.0,  reason: 'Compensação — dia de folga', balanceAfter: 10.0 },
      { id: 5, date: new Date('2026-08-15'), type: 'credit', hours: 6.0,  reason: 'Horas extra — migração de sistemas', balanceAfter: 18.0 },
      { id: 6, date: new Date('2026-08-05'), type: 'credit', hours: 2.0,  reason: 'Horas extra — suporte urgente', balanceAfter: 12.0 },
      { id: 7, date: new Date('2026-07-30'), type: 'debit',  hours: 4.0,  reason: 'Compensação — meio-dia', balanceAfter: 10.0 },
      { id: 8, date: new Date('2026-07-15'), type: 'credit', hours: 16.0, reason: 'Banco inicial', balanceAfter: 14.0 }
    ];
    return of(data).pipe(delay(300));
  }

  getHistoryRecords(): Observable<TimeRecord[]> {
    const data: TimeRecord[] = [
      // ===== SETEMBRO 2026 =====
      { id: 1,  date: new Date('2026-09-01'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      { id: 2,  date: new Date('2026-09-02'), clockIn: '08:05', clockOut: '17:15', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.2, overtime: 0.2, status: 'present' },
      { id: 3,  date: new Date('2026-09-03'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      { id: 4,  date: new Date('2026-09-04'), clockIn: '08:10', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 7.9, overtime: 0,   status: 'late', notes: 'Atraso de 10 minutos' },
      { id: 5,  date: new Date('2026-09-05'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      { id: 6,  date: new Date('2026-09-08'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      { id: 7,  date: new Date('2026-09-09'), clockIn: '',      clockOut: '',      workedHours: 0,   overtime: 0,   status: 'absent', notes: 'Falta por justificar' },
      { id: 8,  date: new Date('2026-09-10'), clockIn: '08:00', clockOut: '17:30', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.5, overtime: 0.5, status: 'present' },
      { id: 9,  date: new Date('2026-09-11'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      { id: 10, date: new Date('2026-09-12'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      { id: 11, date: new Date('2026-09-15'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      { id: 12, date: new Date('2026-09-16'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'justified', notes: 'Consulta médica' },
      { id: 13, date: new Date('2026-09-17'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      { id: 14, date: new Date('2026-09-18'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      { id: 15, date: new Date('2026-09-19'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      { id: 16, date: new Date('2026-09-22'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      { id: 17, date: new Date('2026-09-23'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      // ===== AGOSTO 2026 =====
      { id: 18, date: new Date('2026-08-04'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      { id: 19, date: new Date('2026-08-05'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      { id: 20, date: new Date('2026-08-06'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      { id: 21, date: new Date('2026-08-07'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      { id: 22, date: new Date('2026-08-10'), clockIn: '',      clockOut: '',      workedHours: 0,   overtime: 0,   status: 'vacation', notes: 'Férias aprovadas' },
      { id: 23, date: new Date('2026-08-11'), clockIn: '',      clockOut: '',      workedHours: 0,   overtime: 0,   status: 'vacation', notes: 'Férias aprovadas' },
      { id: 24, date: new Date('2026-08-12'), clockIn: '',      clockOut: '',      workedHours: 0,   overtime: 0,   status: 'vacation', notes: 'Férias aprovadas' },
      { id: 25, date: new Date('2026-08-13'), clockIn: '',      clockOut: '',      workedHours: 0,   overtime: 0,   status: 'vacation', notes: 'Férias aprovadas' },
      { id: 26, date: new Date('2026-08-14'), clockIn: '',      clockOut: '',      workedHours: 0,   overtime: 0,   status: 'vacation', notes: 'Férias aprovadas' },
      { id: 27, date: new Date('2026-08-17'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      { id: 28, date: new Date('2026-08-18'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      { id: 29, date: new Date('2026-08-19'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      { id: 30, date: new Date('2026-08-20'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      { id: 31, date: new Date('2026-08-21'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      { id: 32, date: new Date('2026-08-24'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      { id: 33, date: new Date('2026-08-25'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      { id: 34, date: new Date('2026-08-26'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      { id: 35, date: new Date('2026-08-27'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' },
      { id: 36, date: new Date('2026-08-28'), clockIn: '08:00', clockOut: '17:30', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.5, overtime: 0.5, status: 'present' },
      { id: 37, date: new Date('2026-08-31'), clockIn: '08:00', clockOut: '17:00', intervalStart: '12:30', intervalEnd: '13:30', workedHours: 8.0, overtime: 0,   status: 'present' }
    ];
    return of(data).pipe(delay(400));
  }

  submitAbsenceRequest(payload: any): Observable<{ success: boolean; message: string }> {
    // Simulação de envio — substituir por HTTP POST no futuro
    return of({ success: true, message: 'Pedido submetido com sucesso.' }).pipe(delay(700));
  }

  getVacationBalance(): Observable<{ total: number; used: number; available: number; pending: number }> {
    const data = { total: 22, used: 10, available: 10, pending: 2 };
    return of(data).pipe(delay(200));
  }
}