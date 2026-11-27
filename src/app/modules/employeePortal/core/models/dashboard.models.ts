export interface StatCardData {
  label: string;
  value: string;
  icon: string;
  color: string;
  trend?: number;
}

export interface ActivityItem {
  id: number;
  type: 'vacation' | 'birthday' | 'training' | 'document' | 'other';
  title: string;
  description: string;
  date: Date;
  userInitials?: string;
}

export interface ChartDataset {
  label?: string;
  data: number[];
  backgroundColor?: string | string[];
  borderColor?: string;
  borderWidth?: number;
  fill?: boolean;
  tension?: number;
}

export interface ChartData {
  labels: string[];
  datasets: ChartDataset[];
}

export interface DashboardData {
  stats: StatCardData[];
  weeklyHours: ChartData;
  productivity: ChartData;
  absences: ChartData;
  activities: ActivityItem[];
  upcomingEvents: ActivityItem[];
}