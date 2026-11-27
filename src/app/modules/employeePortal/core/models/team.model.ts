export type MemberStatus = 'online' | 'busy' | 'away' | 'vacation' | 'leave' | 'offline';

export interface TeamMember {
  id: number;
  fullName: string;
  initials: string;
  photoUrl?: string;
  position: string;
  department: string;
  email: string;
  phone: string;
  extension?: string;
  location: string;
  status: MemberStatus;
  isManager: boolean;
  isDirect?: boolean;
  joinedAt: Date;
  skills: string[];
}

export interface TeamStats {
  totalMembers: number;
  online: number;
  onVacation: number;
  onLeave: number;
  busy: number;
  avgPerformance: number;
}

export interface TeamAbsence {
  memberName: string;
  initials: string;
  type: 'vacation' | 'leave' | 'training' | 'sick';
  startDate: Date;
  endDate: Date;
  days: number;
}

export interface DirectoryContact {
  id: number;
  fullName: string;
  initials: string;
  photoUrl?: string;
  position: string;
  department: string;
  email: string;
  phone: string;
  extension?: string;
  location: string;
  status: MemberStatus;
  skills: string[];
  isFavorite?: boolean;
}

export interface OrgNode {
  id: number;
  name: string;
  initials: string;
  position: string;
  department: string;
  photoUrl?: string;
  level: number;
  parentId?: number;
  children: OrgNode[];
  memberCount?: number;
  expanded?: boolean;
}

export interface DepartmentSummary {
  name: string;
  headcount: number;
  manager: string;
  color: string;
  icon: string;
}