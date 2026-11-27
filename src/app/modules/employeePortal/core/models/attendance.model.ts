export type RecordStatus = 'present' | 'absent' | 'late' | 'justified' | 'vacation' | 'holiday';
export type FaultStatus = 'pending' | 'justified' | 'unjustified';
export type AbsenceType = 'vacation' | 'sick' | 'maternity' | 'paternity' | 'bereavement' | 'unpaid' | 'other';
export type AbsenceStatus = 'pending' | 'approved' | 'rejected' | 'cancelled';
export type BankMovementType = 'credit' | 'debit';

export interface TimeRecord {
  id: number;
  date: Date;
  clockIn: string;      // '08:05'
  clockOut: string;     // '17:10'
  intervalStart?: string;
  intervalEnd?: string;
  workedHours: number;  // 8.2
  overtime: number;
  status: RecordStatus;
  notes?: string;
}

export interface TodayClock {
  clockIn?: string;
  clockOut?: string;
  intervalStart?: string;
  intervalEnd?: string;
  workedMinutes: number;
}

export interface Schedule {
  id: number;
  name: string;
  type: 'fixed' | 'rotative' | 'flexible';
  startTime: string;
  endTime: string;
  intervalMinutes: number;
  weeklyHours: number;
  workDays: string[]; // ['Seg','Ter','Qua','Qui','Sex']
  effectiveFrom: Date;
}

export interface Fault {
  id: number;
  date: Date;
  type: 'delay' | 'early-exit' | 'full-absence';
  minutes: number;
  status: FaultStatus;
  justification?: string;
  proofAttached: boolean;
}

export interface Absence {
  id: number;
  type: AbsenceType;
  startDate: Date;
  endDate: Date;
  days: number;
  status: AbsenceStatus;
  requestedAt: Date;
  reason?: string;
  approvedBy?: string;
}

export interface BankMovement {
  id: number;
  date: Date;
  type: BankMovementType;
  hours: number;
  reason: string;
  balanceAfter: number;
}

export interface HourBankBalance {
  currentBalance: number;       // em horas
  totalCredits: number;
  totalDebits: number;
  lastMovement: Date;
  limit: number;
}

export interface AttendanceSummary {
  month: string;                // 'setembro 2026'
  presentDays: number;
  absentDays: number;
  lateDays: number;
  justifiedDays: number;
  totalWorkedHours: number;
  totalOvertimeHours: number;
  attendanceRate: number;       // percentagem
}