import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VacationService } from '../../../core/services/vacation.service';
import { TeamVacation } from '../../../core/models/vacation.model';

@Component({
  selector: 'app-team-vacations',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './team-vacations.html',
  styleUrls: ['./team-vacations.scss']
})
export class TeamVacations implements OnInit {
  teamVacations: TeamVacation[] = [];
  filtered: TeamVacation[] = [];
  loading = true;
  viewMode: 'list' | 'grid' = 'grid';
  activeFilter: 'all' | 'current' | 'upcoming' | 'pending' = 'all';

  constructor(private service: VacationService) { }

  ngOnInit(): void {
    this.service.getTeamVacations().subscribe(data => {
      this.teamVacations = data;
      this.applyFilter();
      this.loading = false;
    });
  }

  setView(m: 'list' | 'grid'): void { this.viewMode = m; }
  setFilter(f: typeof this.activeFilter): void { this.activeFilter = f; this.applyFilter(); }

  applyFilter(): void {
    const today = new Date();
    if (this.activeFilter === 'all') this.filtered = this.teamVacations;
    else if (this.activeFilter === 'current') this.filtered = this.teamVacations.filter(v => new Date(v.startDate) <= today && new Date(v.endDate) >= today);
    else if (this.activeFilter === 'upcoming') this.filtered = this.teamVacations.filter(v => new Date(v.startDate) > today);
    else if (this.activeFilter === 'pending') this.filtered = this.teamVacations.filter(v => v.status === 'pending');
  }

  countByFilter(f: string): number {
    const today = new Date();
    if (f === 'current') return this.teamVacations.filter(v => new Date(v.startDate) <= today && new Date(v.endDate) >= today).length;
    if (f === 'upcoming') return this.teamVacations.filter(v => new Date(v.startDate) > today).length;
    if (f === 'pending') return this.teamVacations.filter(v => v.status === 'pending').length;
    return this.teamVacations.length;
  }

  formatDate(d: Date): string { return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short' }); }

  getStatusLabel(s: string): string { const m: any = { pending: 'Pendente', approved: 'Aprovada', rejected: 'Rejeitada', cancelled: 'Cancelada' }; return m[s] || s; }
  getStatusIcon(s: string): string { const m: any = { pending: 'fa-clock', approved: 'fa-check-circle', rejected: 'fa-times-circle', cancelled: 'fa-ban' }; return m[s] || 'fa-circle'; }
}