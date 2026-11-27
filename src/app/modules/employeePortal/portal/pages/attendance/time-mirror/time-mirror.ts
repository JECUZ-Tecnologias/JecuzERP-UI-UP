import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AttendanceService } from '../../../../core/services/attendance.service';
import { TimeRecord, AttendanceSummary } from '../../../../core/models/attendance.model';

@Component({
  selector: 'app-time-mirror',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './time-mirror.html',
  styleUrls: ['./time-mirror.scss']
})
export class TimeMirror implements OnInit {

  records: TimeRecord[] = [];
  summary!: AttendanceSummary;
  loading = true;

  constructor(private service: AttendanceService) { }

  ngOnInit(): void {
    this.service.getMonthRecords().subscribe(r => { this.records = r; this.loading = false; });
    this.service.getSummary().subscribe(s => this.summary = s);
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('pt-PT', { day: '2-digit', month: '2-digit', year: 'numeric' });
  }

  formatWeekday(date: Date): string {
    return new Date(date).toLocaleDateString('pt-PT', { weekday: 'short' });
  }

  formatHours(h: number): string {
    if (h === 0) return '—';
    const hours = Math.floor(h);
    const mins = Math.round((h - hours) * 60);
    return hours + 'h' + (mins > 0 ? ' ' + mins + 'm' : '');
  }

  getStatusLabel(status: string): string {
    switch (status) {
      case 'present': return 'Presente';
      case 'absent': return 'Falta';
      case 'late': return 'Atraso';
      case 'justified': return 'Justificado';
      case 'vacation': return 'Férias';
      case 'holiday': return 'Feriado';
      default: return status;
    }
  }

  getStatusIcon(status: string): string {
    switch (status) {
      case 'present': return 'fa-check-circle';
      case 'absent': return 'fa-times-circle';
      case 'late': return 'fa-clock';
      case 'justified': return 'fa-file-medical';
      case 'vacation': return 'fa-umbrella-beach';
      case 'holiday': return 'fa-star';
      default: return 'fa-circle';
    }
  }
}