import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AttendanceService } from '../../../../core/services/attendance.service';
import { Absence } from '../../../../core/models/attendance.model';

@Component({
  selector: 'app-my-absences',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './my-absences.html',
  styleUrls: ['./my-absences.scss']
})
export class MyAbsences implements OnInit {

  absences: Absence[] = [];
  filtered: Absence[] = [];
  loading = true;
  viewMode: 'list' | 'grid' = 'list';
  activeFilter: 'all' | 'pending' | 'approved' | 'rejected' | 'cancelled' = 'all';

  constructor(private service: AttendanceService) { }

  ngOnInit(): void {
    this.service.getAbsences().subscribe(data => {
      this.absences = data;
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
      ? this.absences
      : this.absences.filter(a => a.status === this.activeFilter);
  }

  countByStatus(s: string): number {
    return this.absences.filter(a => a.status === s).length;
  }

  get totalDays(): number {
    return this.filtered.reduce((s, a) => s + a.days, 0);
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  getTypeLabel(type: string): string {
    const map: any = {
      vacation: 'Férias', sick: 'Baixa médica', maternity: 'Licença maternidade',
      paternity: 'Licença paternidade', bereavement: 'Falecimento', unpaid: 'Sem vencimento', other: 'Outro'
    };
    return map[type] || 'Outro';
  }

  getTypeIcon(type: string): string {
    const map: any = {
      vacation: 'fa-umbrella-beach', sick: 'fa-notes-medical',
      maternity: 'fa-baby', paternity: 'fa-baby',
      bereavement: 'fa-heart-broken', unpaid: 'fa-user-clock', other: 'fa-calendar'
    };
    return map[type] || 'fa-calendar';
  }

  getStatusLabel(s: string): string {
    const map: any = { pending: 'Pendente', approved: 'Aprovada', rejected: 'Rejeitada', cancelled: 'Cancelada' };
    return map[s] || s;
  }

  getStatusIcon(s: string): string {
    const map: any = {
      pending: 'fa-clock', approved: 'fa-check-circle',
      rejected: 'fa-times-circle', cancelled: 'fa-ban'
    };
    return map[s] || 'fa-circle';
  }
}