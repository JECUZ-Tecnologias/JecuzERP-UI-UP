import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VacationService } from '../../../core/services/vacation.service';
import { Holiday } from '../../../core/models/vacation.model';

interface CalendarDay {
  day: number;
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  isWeekend: boolean;
  holiday?: Holiday;
  isMyVacation: boolean;
  isTeamVacation: boolean;
}

@Component({
  selector: 'app-vacation-calendar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vacation-calendar.html',
  styleUrls: ['./vacation-calendar.scss']
})
export class VacationCalendar implements OnInit {
  currentDate = new Date(2026, 9, 1); // outubro 2026
  days: CalendarDay[] = [];
  weekDays = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
  holidays: Holiday[] = [];
  loading = true;

  monthLabel = '';

  constructor(private service: VacationService) { }

  ngOnInit(): void {
    this.service.getHolidays().subscribe(h => {
      this.holidays = h;
      this.buildCalendar();
      this.loading = false;
    });
  }

  buildCalendar(): void {
    const y = this.currentDate.getFullYear();
    const m = this.currentDate.getMonth();
    this.monthLabel = this.currentDate.toLocaleDateString('pt-PT', { month: 'long', year: 'numeric' });

    const firstDay = new Date(y, m, 1).getDay();
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    const today = new Date();

    this.days = [];
    // Dias do mês anterior
    const prevDays = new Date(y, m, 0).getDate();
    for (let i = firstDay - 1; i >= 0; i--) {
      const d = new Date(y, m - 1, prevDays - i);
      this.days.push({ day: prevDays - i, date: d, isCurrentMonth: false, isToday: false, isWeekend: d.getDay() === 0 || d.getDay() === 6, isMyVacation: false, isTeamVacation: false });
    }
    // Dias do mês
    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(y, m, d);
      const holiday = this.holidays.find(h => new Date(h.date).toDateString() === date.toDateString());
      const isMyVac = (d === 15) || (d >= 20 && d <= 27);
      const isTeamVac = [5, 8, 12, 22].includes(d);
      this.days.push({
        day: d, date, isCurrentMonth: true,
        isToday: date.toDateString() === today.toDateString(),
        isWeekend: date.getDay() === 0 || date.getDay() === 6,
        holiday, isMyVacation: isMyVac, isTeamVacation: isTeamVac
      });
    }
  }

  prevMonth(): void { this.currentDate = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() - 1, 1); this.buildCalendar(); }
  nextMonth(): void { this.currentDate = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() + 1, 1); this.buildCalendar(); }
  today(): void { this.currentDate = new Date(); this.buildCalendar(); }

  formatDate(d: Date): string { return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'long', year: 'numeric' }); }
  getHolidayTypeLabel(t: string): string { const m: any = { national: 'Nacional', religious: 'Religioso', municipal: 'Municipal' }; return m[t] || t; }
}