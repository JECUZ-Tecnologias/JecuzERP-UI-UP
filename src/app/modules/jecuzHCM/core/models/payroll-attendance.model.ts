export interface TimeField {
  hour: number;
  minute: number;
  second: number;
  nano: number;
}

export interface PayrollAttendanceModel {
  id: number;
  attendanceTypeId: number;
  clockIn: TimeField;
  clockOut: TimeField;
  referenceDate: string;
  workedTime: number;
  latenessTime: number;
  earlyLeave: number;
  createdAt: string;
  updatedAt: string;
  observation: string;
  companyId: number;
}
