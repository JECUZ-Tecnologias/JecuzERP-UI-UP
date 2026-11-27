import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AttendanceService } from '../../../../core/services/attendance.service';
import { TimeRecord } from '../../../../core/models/attendance.model';

@Component({
  selector: 'app-time-history',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './time-history.html',
  styleUrls: ['./time-history.scss']
})
export class TimeHistory implements OnInit {

  allRecords: TimeRecord[] = [];
  filteredRecords: TimeRecord[] = [];
  loading = true;

  viewMode: 'list' | 'grid' = 'list';
  selectedMonth = '2026-09';
  months = [
    { value: '2026-09', label: 'Setembro 2026' },
    { value: '2026-08', label: 'Agosto 2026' }
  ];
  activeStatus: 'all' | 'present' | 'absent' | 'late' | 'justified' | 'vacation' = 'all';

  constructor(private service: AttendanceService) { }

  ngOnInit(): void {
    this.service.getHistoryRecords().subscribe(data => {
      this.allRecords = data;
      this.applyFilters();
      this.loading = false;
    });
  }

  setView(mode: 'list' | 'grid'): void {
    this.viewMode = mode;
  }

  setStatus(s: typeof this.activeStatus): void {
    this.activeStatus = s;
    this.applyFilters();
  }

  applyFilters(): void {
    let list = this.allRecords.filter(r => {
      const d = new Date(r.date);
      const key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
      return key === this.selectedMonth;
    });

    if (this.activeStatus !== 'all') {
      list = list.filter(r => r.status === this.activeStatus);
    }

    this.filteredRecords = list;
  }

  onMonthChange(): void {
    this.applyFilters();
  }

  countByStatus(s: string): number {
    return this.filteredRecords.filter(r => r.status === s).length;
  }

  // Stats do mês
  get totalWorkedHours(): number {
    return this.filteredRecords.reduce((sum, r) => sum + r.workedHours, 0);
  }
  get totalOvertime(): number {
    return this.filteredRecords.reduce((sum, r) => sum + r.overtime, 0);
  }
  get presentCount(): number {
    return this.filteredRecords.filter(r => r.status === 'present' || r.status === 'late').length;
  }
  get absentCount(): number {
    return this.filteredRecords.filter(r => r.status === 'absent').length;
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('pt-PT', { day: '2-digit', month: '2-digit', year: 'numeric' });
  }

  formatWeekday(date: Date): string {
    return new Date(date).toLocaleDateString('pt-PT', { weekday: 'short' });
  }

  formatMonthDay(date: Date): string {
    return new Date(date).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short' });
  }

  formatHours(h: number): string {
    if (h === 0) return '—';
    const hours = Math.floor(h);
    const mins = Math.round((h - hours) * 60);
    return hours + 'h' + (mins > 0 ? String(mins).padStart(2, '0') : '');
  }

  getStatusLabel(s: string): string {
    const map: any = {
      present: 'Presente', absent: 'Falta', late: 'Atraso',
      justified: 'Justificado', vacation: 'Férias', holiday: 'Feriado'
    };
    return map[s] || s;
  }

  getStatusIcon(s: string): string {
    const map: any = {
      present: 'fa-check-circle', absent: 'fa-times-circle', late: 'fa-clock',
      justified: 'fa-file-medical', vacation: 'fa-umbrella-beach', holiday: 'fa-star'
    };
    return map[s] || 'fa-circle';
  }
}