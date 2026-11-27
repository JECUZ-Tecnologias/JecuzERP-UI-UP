export type TicketCategory = 'hr' | 'it' | 'finance' | 'facilities' | 'payroll' | 'benefits' | 'training' | 'other';
export type TicketStatus = 'open' | 'in-progress' | 'waiting' | 'resolved' | 'closed' | 'cancelled';
export type TicketPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface TicketAttachment {
  id: number;
  name: string;
  size: number;
  type: string;
}

export interface TicketMessage {
  id: number;
  author: string;
  authorRole: string;
  isStaff: boolean;
  message: string;
  date: Date;
  attachments?: TicketAttachment[];
}

export interface Ticket {
  id: number;
  reference: string;
  subject: string;
  description: string;
  category: TicketCategory;
  status: TicketStatus;
  priority: TicketPriority;
  createdAt: Date;
  updatedAt: Date;
  resolvedAt?: Date;
  closedAt?: Date;
  assignedTo?: string;
  slaDeadline?: Date;
  satisfactionRating?: number;
  messages: TicketMessage[];
  attachments: TicketAttachment[];
  tags: string[];
}

export interface TicketSummary {
  total: number;
  open: number;
  inProgress: number;
  waiting: number;
  resolved: number;
  closed: number;
  avgResolutionHours: number;
  satisfactionScore: number;
}

export interface CategoryOption {
  value: TicketCategory;
  label: string;
  description: string;
  icon: string;
  color: string;
  estimatedHours: number;
}

export interface HelpArticle {
  id: number;
  title: string;
  summary: string;
  category: TicketCategory;
  views: number;
  helpful: number;
  url?: string;
}

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
  category: TicketCategory;
  views: number;
}

export interface NewTicketPayload {
  category: TicketCategory;
  subject: string;
  description: string;
  priority: TicketPriority;
  attachments: TicketAttachment[];
  tags?: string[];
}