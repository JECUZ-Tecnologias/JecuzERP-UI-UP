import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TeamService } from '../../../core/services/team.service';
import { TeamMember, TeamStats, TeamAbsence, MemberStatus } from '../../../core/models/team.model';

@Component({
  selector: 'app-my-team',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './my-team.html',
  styleUrls: ['./my-team.scss']
})
export class MyTeam implements OnInit {
  members: TeamMember[] = [];
  filtered: TeamMember[] = [];
  absences: TeamAbsence[] = [];
  stats!: TeamStats;
  loading = true;
  searchTerm = '';
  activeFilter: 'all' | 'online' | 'vacation' | 'leave' = 'all';
  viewMode: 'grid' | 'list' = 'grid';
  toast: { type: 'success' | 'error'; message: string } | null = null;
  private toastTimer: any = null;

  constructor(private service: TeamService) { }

  ngOnInit(): void {
    this.service.getTeamStats().subscribe(s => this.stats = s);
    this.service.getTeamMembers().subscribe(m => {
      this.members = m;
      this.applyFilter();
      this.loading = false;
    });
    this.service.getTeamAbsences().subscribe(a => this.absences = a);
  }

  get manager(): TeamMember | undefined { return this.members.find(m => m.isManager); }
  get directReports(): TeamMember[] { return this.members.filter(m => !m.isManager); }

  setFilter(f: typeof this.activeFilter): void { this.activeFilter = f; this.applyFilter(); }
  setView(v: 'grid' | 'list'): void { this.viewMode = v; }
  onSearch(): void { this.applyFilter(); }

  applyFilter(): void {
    let list = [...this.members];
    if (this.activeFilter === 'online') list = list.filter(m => m.status === 'online' || m.status === 'busy');
    if (this.activeFilter === 'vacation') list = list.filter(m => m.status === 'vacation');
    if (this.activeFilter === 'leave') list = list.filter(m => m.status === 'leave');
    if (this.searchTerm.trim()) {
      const t = this.searchTerm.toLowerCase();
      list = list.filter(m =>
        m.fullName.toLowerCase().includes(t) ||
        m.position.toLowerCase().includes(t) ||
        m.email.toLowerCase().includes(t)
      );
    }
    this.filtered = list;
  }

  countByStatus(s: MemberStatus): number { return this.members.filter(m => m.status === s).length; }

  getStatusLabel(s: string): string {
    const m: any = { online: 'Online', busy: 'Ocupado', away: 'Ausente', vacation: 'Férias', leave: 'Licença', offline: 'Offline' };
    return m[s] || s;
  }
  getStatusIcon(s: string): string {
    const m: any = { online: 'fa-circle', busy: 'fa-circle', away: 'fa-circle', vacation: 'fa-umbrella-beach', leave: 'fa-user-clock', offline: 'fa-circle' };
    return m[s] || 'fa-circle';
  }
  getAbsenceIcon(t: string): string {
    const m: any = { vacation: 'fa-umbrella-beach', leave: 'fa-user-clock', training: 'fa-graduation-cap', sick: 'fa-heartbeat' };
    return m[t] || 'fa-calendar';
  }
  getAbsenceLabel(t: string): string {
    const m: any = { vacation: 'Férias', leave: 'Licença', training: 'Formação', sick: 'Baixa médica' };
    return m[t] || t;
  }
  getAbsenceColor(t: string): string {
    const m: any = { vacation: '#0b3ba3', leave: '#7c3aed', training: '#16a34a', sick: '#dc2626' };
    return m[t] || '#64748b';
  }

  formatDate(d: Date): string {
    return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  sendEmail(m: TeamMember): void {
    window.location.href = 'mailto:' + m.email;
  }
  call(m: TeamMember): void {
    this.showToast('success', 'A ligar para ' + m.phone);
  }
  chat(m: TeamMember): void {
    this.showToast('success', 'Chat com ' + m.fullName + ' iniciado.');
  }

  private showToast(type: 'success' | 'error', message: string): void {
    this.toast = { type, message };
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toast = null, 3000);
  }
}