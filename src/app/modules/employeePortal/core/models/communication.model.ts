export type AnnouncementCategory = 'hr' | 'it' | 'finance' | 'general' | 'urgent' | 'event';
export type AnnouncementPriority = 'low' | 'normal' | 'high' | 'urgent';
export type NewsCategory = 'company' | 'department' | 'achievement' | 'culture' | 'social';
export type EventType = 'meeting' | 'training' | 'celebration' | 'workshop' | 'conference' | 'other';
export type EventStatus = 'upcoming' | 'ongoing' | 'past' | 'cancelled';
export type AdCategory = 'job' | 'service' | 'product' | 'real-estate' | 'car' | 'other';

export interface Announcement {
  id: number;
  title: string;
  content: string;
  category: AnnouncementCategory;
  priority: AnnouncementPriority;
  publishedAt: Date;
  expiresAt?: Date;
  author: string;
  authorRole: string;
  isRead: boolean;
  isPinned?: boolean;
  attachments?: string[];
}

export interface NewsArticle {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  category: NewsCategory;
  imageUrl: string;
  publishedAt: Date;
  author: string;
  authorRole: string;
  readTime: number;
  views: number;
  likes: number;
  isLiked?: boolean;
  tags: string[];
}

export interface CompanyEvent {
  id: number;
  title: string;
  description: string;
  type: EventType;
  status: EventStatus;
  startDate: Date;
  endDate: Date;
  location: string;
  organizer: string;
  attendeesCount: number;
  maxAttendees?: number;
  isRegistered: boolean;
  imageUrl?: string;
  requiresRegistration: boolean;
}

export interface ClassifiedAd {
  id: number;
  title: string;
  description: string;
  category: AdCategory;
  price?: string;
  location: string;
  postedBy: string;
  postedByInitials: string;
  postedAt: Date;
  expiresAt?: Date;
  contactEmail?: string;
  contactPhone?: string;
  imageUrl?: string;
  isActive: boolean;
}

export interface CommunicationSummary {
  unreadAnnouncements: number;
  unreadNews: number;
  upcomingEvents: number;
  activeAds: number;
  totalPublished: number;
}