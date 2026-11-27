import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StaffWebsiteService } from '../../core/services/staff-website.service';
import { CalendarEvent } from '../../core/models/staff-website.models';

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './calendar.html',
  styleUrls: ['./calendar.scss']
})
export class Calendar implements OnInit {
  currentDate: Date = new Date(2026, 8, 1); // setembro de 2026
  calendarDays: { day: number; hasEvent: boolean; eventTitle?: string; eventType?: string }[] = [];
  monthLabel: string = '';

  constructor(private staffService: StaffWebsiteService) { }

  ngOnInit(): void {
    this.staffService.getCalendarEvents().subscribe((events: CalendarEvent[]) => {
      this.buildCalendar(this.currentDate, events);
    });
  }

  buildCalendar(date: Date, events: CalendarEvent[]): void {
    const year = date.getFullYear();
    const month = date.getMonth();
    this.monthLabel = date.toLocaleDateString('pt-PT', { month: 'long', year: 'numeric' });
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    this.calendarDays = [];
    for (let i = 0; i < firstDay; i++) {
      this.calendarDays.push({ day: 0, hasEvent: false });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const dayEvents = events.filter(e => {
        const ed = new Date(e.date);
        return ed.getFullYear() === year && ed.getMonth() === month && ed.getDate() === d;
      });
      if (dayEvents.length > 0) {
        this.calendarDays.push({ day: d, hasEvent: true, eventTitle: dayEvents[0].title, eventType: dayEvents[0].type });
      } else {
        this.calendarDays.push({ day: d, hasEvent: false });
      }
    }
  }
}
