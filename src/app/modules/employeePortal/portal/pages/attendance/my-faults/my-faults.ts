import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AttendanceService } from '../../../../core/services/attendance.service';
import { Fault } from '../../../../core/models/attendance.model';

@Component({
  selector: 'app-my-faults',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './my-faults.html',
  styleUrls: ['./my-faults.scss']
})
export class MyFaults implements OnInit {

  faults: Fault[] = [];
  filtered: Fault[] = [];
  loading = true;
  viewMode: 'list' | 'grid' = 'list';
  activeFilter: 'all' | 'pending' | 'justified' | 'unjustified' = 'all';

  constructor(private service: AttendanceService) { }

  ngOnInit(): void {
    this.service.getFaults().subscribe(data => {
      this.faults = data;
      this.applyFilter();
      this.loading = false;
    });
  }

  setView(mode: 'list' | 'grid'): void { this.viewMode = mode; }

  setFilter(f: typeof this.activeFilter): void {
    this.activeFilter = f;
    this.applyFilter();
  }

  applyFilter(): void {
    this.filtered = this.activeFilter === 'all'
      ? this.faults
      : this.faults.filter(f => f.status === this.activeFilter);
  }

  countByStatus(s: string): number {
    return this.faults.filter(f => f.status === s).length;
  }

  get totalMinutes(): number {
    return this.filtered.reduce((s, f) => s + f.minutes, 0);
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  formatMinutes(mins: number): string {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    if (h === 0) return m + ' min';
    if (m === 0) return h + 'h';
    return h + 'h ' + m + 'm';
  }

  getTypeLabel(type: string): string {
    const map: any = { delay: 'Atraso', 'early-exit': 'Saída antecipada', 'full-absence': 'Falta completa' };
    return map[type] || type;
  }

  getTypeIcon(type: string): string {
    const map: any = { delay: 'fa-hourglass-half', 'early-exit': 'fa-sign-out-alt', 'full-absence': 'fa-user-times' };
    return map[type] || 'fa-circle';
  }

  getStatusLabel(s: string): string {
    const map: any = { pending: 'Pendente', justified: 'Justificada', unjustified: 'Não justificada' };
    return map[s] || s;
  }

  getStatusIcon(s: string): string {
    const map: any = { pending: 'fa-clock', justified: 'fa-check-circle', unjustified: 'fa-times-circle' };
    return map[s] || 'fa-circle';
  }
}