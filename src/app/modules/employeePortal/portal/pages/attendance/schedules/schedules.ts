import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AttendanceService } from '../../../../core/services/attendance.service';
import { Schedule } from '../../../../core/models/attendance.model';

@Component({
  selector: 'app-schedules',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './schedules.html',
  styleUrls: ['./schedules.scss']
})
export class Schedules implements OnInit {

  schedules: Schedule[] = [];
  loading = true;

  weekDays = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];
  shortDays = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];

  constructor(private service: AttendanceService) { }

  ngOnInit(): void {
    this.service.getSchedules().subscribe(data => {
      this.schedules = data;
      this.loading = false;
    });
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('pt-PT', { day: '2-digit', month: 'long', year: 'numeric' });
  }

  isWorkDay(day: string): boolean {
    return this.schedules.length > 0 && this.schedules[0].workDays.includes(day);
  }

  getTypeLabel(type: string): string {
    switch (type) {
      case 'fixed': return 'Fixo';
      case 'rotative': return 'Rotativo';
      case 'flexible': return 'Flexível';
      default: return type;
    }
  }
}