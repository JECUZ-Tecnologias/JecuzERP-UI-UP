export interface AbsenceJustificationModel {
  id?: number | string;
  payrollAttendanceId: number | string;
  documentId: number | string;
  motive: string;
  stateId: number | string;
  submittedBy: number | string;
  validatedBy: number | string;
  approvedBy: number | string;
  companyId: number | string;
  createdAt?: string;
  updatedAt?: string;
}
