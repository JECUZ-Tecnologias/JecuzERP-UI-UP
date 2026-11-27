import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { VacationService } from '../../../core/services/vacation.service';
import { VacationRequest } from '../../../core/models/vacation.model';

type LeaveFilter = 'sick' | 'maternity' | 'paternity' | 'bereavement' | 'marriage';
type ActiveFilter = 'all' | LeaveFilter;

interface LeaveType {
  key: LeaveFilter;
  label: string;
  icon: string;
  color: string;
}

@Component({
  selector: 'app-vacation-absence',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './vacation-absence.html',
  styleUrls: ['./vacation-absence.scss']
})
export class VacationAbsence implements OnInit {
  leaves: VacationRequest[] = [];
  filtered: VacationRequest[] = [];
  loading = true;
  viewMode: 'list' | 'grid' = 'grid';
  activeFilter: ActiveFilter = 'all';

  leaveTypes: LeaveType[] = [
    { key: 'sick',        label: 'Baixa médica', icon: 'fa-notes-medical', color: '#dc2626' },
    { key: 'maternity',   label: 'Maternidade',  icon: 'fa-baby',           color: '#db2777' },
    { key: 'paternity',   label: 'Paternidade',  icon: 'fa-baby',           color: '#0891b2' },
    { key: 'bereavement', label: 'Falecimento',  icon: 'fa-heart-broken',   color: '#4b5563' },
    { key: 'marriage',    label: 'Casamento',    icon: 'fa-ring',           color: '#f59e0b' }
  ];

  constructor(private service: VacationService) { }

  ngOnInit(): void {
    this.service.getLeaves().subscribe(data => {
      this.leaves = data;
      this.applyFilter();
      this.loading = false;
    });
  }

  setView(m: 'list' | 'grid'): void { this.viewMode = m; }

  setFilter(f: ActiveFilter): void {
    this.activeFilter = f;
    this.applyFilter();
  }

  applyFilter(): void {
    this.filtered = this.activeFilter === 'all'
      ? this.leaves
      : this.leaves.filter(l => l.type === this.activeFilter);
  }

  countByType(t: LeaveFilter): number {
    return this.leaves.filter(l => l.type === t).length;
  }

  getTotalDays(): number {
    return this.filtered.reduce((s, l) => s + l.days, 0);
  }

  formatDate(d: Date): string {
    return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  getTypeLabel(t: string): string {
    const m: any = { sick: 'Baixa médica', maternity: 'Licença maternidade', paternity: 'Licença paternidade', bereavement: 'Falecimento', marriage: 'Casamento', unpaid: 'Sem vencimento', other: 'Outro' };
    return m[t] || t;
  }

  getTypeIcon(t: string): string {
    const m: any = { sick: 'fa-notes-medical', maternity: 'fa-baby', paternity: 'fa-baby', bereavement: 'fa-heart-broken', marriage: 'fa-ring', unpaid: 'fa-user-clock', other: 'fa-calendar' };
    return m[t] || 'fa-calendar';
  }

  getStatusLabel(s: string): string {
    const m: any = { pending: 'Pendente', approved: 'Aprovada', rejected: 'Rejeitada', cancelled: 'Cancelada' };
    return m[s] || s;
  }

  getStatusIcon(s: string): string {
    const m: any = { pending: 'fa-clock', approved: 'fa-check-circle', rejected: 'fa-times-circle', cancelled: 'fa-ban' };
    return m[s] || 'fa-circle';
  }
}