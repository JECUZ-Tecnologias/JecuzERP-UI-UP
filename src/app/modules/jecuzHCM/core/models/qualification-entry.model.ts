export interface QualificationEntry {
  id: number;
  title: string;
  startDate?: string;
  endDate?: string;
  url?: string;
  duration?: string;
  certificate?: string;
  description?: string;
  type: 'experience' | 'education' | 'training';
}
