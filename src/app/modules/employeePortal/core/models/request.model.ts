export type RequestType =
  | 'vacation' | 'leave' | 'advance' | 'document' | 'certificate'
  | 'declaration' | 'data-change' | 'reimbursement' | 'equipment'
  | 'training' | 'schedule' | 'other';

export type RequestStatus = 'draft' | 'pending' | 'in-review' | 'approved' | 'rejected' | 'completed' | 'cancelled';
export type RequestPriority = 'low' | 'medium' | 'high' | 'urgent';
export type RequestCategory = 'hr' | 'finance' | 'it' | 'admin' | 'other';

export interface RequestAttachment {
  id: number;
  name: string;
  size: number;
  type: string;
}

export interface RequestHistoryStep {
  id: number;
  action: string;
  performedBy: string;
  role: string;
  date: Date;
  comment?: string;
  status: RequestStatus;
}

export interface SupportRequest {
  id: number;
  reference: string;
  type: RequestType;
  category: RequestCategory;
  title: string;
  description: string;
  status: RequestStatus;
  priority: RequestPriority;
  createdAt: Date;
  updatedAt: Date;
  dueDate?: Date;
  completedAt?: Date;
  requester: string;
  assignedTo?: string;
  approvedBy?: string;
  attachments: RequestAttachment[];
  history: RequestHistoryStep[];
  details?: { [key: string]: string | number };
}

export interface RequestSummary {
  total: number;
  pending: number;
  inReview: number;
  approved: number;
  completed: number;
  rejected: number;
  avgCompletionDays: number;
}

export interface RequestTypeOption {
  value: RequestType;
  label: string;
  description: string;
  icon: string;
  color: string;
  category: RequestCategory;
  requiresAttachment: boolean;
  estimatedDays: number;
}

export interface NewRequestPayload {
  type: RequestType;
  title: string;
  description: string;
  priority: RequestPriority;
  dueDate?: string;
  attachments: RequestAttachment[];
  details?: { [key: string]: any };
}


// ====================================================
// Interface dedicada ao Dashboard (uso legado)
// O dashboard.service.ts usa um formato "amigável"
// (strings em português) diferente do SupportRequest.
// ====================================================
export interface PortalRequest {
  type: string;
  date: string;
  status: string;
  badge: 'success' | 'warning' | 'info' | 'danger' | string;
  icon?: string;
  reference?: string;
}