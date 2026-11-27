export type NotificationCategory = 'hr' | 'system' | 'training' | 'payroll' | 'document' | 'general';
export type NotificationPriority = 'low' | 'normal' | 'high';

export interface NotificationItem {
  id: number;
  title: string;
  message: string;
  category: NotificationCategory;
  priority: NotificationPriority;
  date: Date;
  read: boolean;
  actionUrl?: string;
  actionLabel?: string;
}
