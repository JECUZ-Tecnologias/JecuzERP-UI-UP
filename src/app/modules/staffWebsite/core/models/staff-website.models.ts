export interface NewsItem {
  id: number;
  title: string;
  summary: string;
  date: Date;
  category: string;
  imageUrl: string;          // URL da imagem real
}

export interface EventItem {
  id: number;
  title: string;
  date: Date;
  location: string;
  type: 'meeting' | 'training' | 'deadline';
  imageUrl: string;          // URL da imagem real
}

export interface QuickLink {
  label: string;
  icon: string;
  route: string;
  color: string;
}

export interface Announcement {
  id: number;
  message: string;
}

export interface CalendarEvent {
  date: Date;
  title: string;
  type: 'meeting' | 'training' | 'deadline';
}
