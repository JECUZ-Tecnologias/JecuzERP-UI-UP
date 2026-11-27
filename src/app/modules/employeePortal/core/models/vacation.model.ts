export type VacationStatus = 'pending' | 'approved' | 'rejected' | 'cancelled';
export type VacationType = 'vacation' | 'sick' | 'maternity' | 'paternity' | 'bereavement' | 'unpaid' | 'marriage' | 'other';

export interface VacationRequest {
  id: number;
  type: VacationType;
  startDate: Date;
  endDate: Date;
  days: number;
  status: VacationStatus;
  requestedAt: Date;
  approvedBy?: string;
  approvedAt?: Date;
  reason?: string;
  notes?: string;
}

export interface VacationBalance {
  total: number;
  used: number;
  available: number;
  pending: number;
  carriedOver: number;   // transitado do ano anterior
  expiring: number;      // a expirar em breve
  expiresOn: Date;       // data limite para usar
}

export interface VacationPeriod {
  id: number;
  label: string;         // ex: "Verão 2026"
  startDate: Date;
  endDate: Date;
  status: 'open' | 'closed' | 'restricted';
  priority: 'low' | 'normal' | 'high';
}

export interface TeamVacation {
  id: number;
  employeeName: string;
  employeeInitials: string;
  department: string;
  photoUrl?: string;
  startDate: Date;
  endDate: Date;
  days: number;
  status: VacationStatus;
}

export interface CalendarVacation {
  date: Date;
  employeeName: string;
  type: VacationType;
  status: VacationStatus;
  isOwn: boolean;
}

export interface Holiday {
  date: Date;
  name: string;
  type: 'national' | 'religious' | 'municipal';
}