import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StaffWebsiteService } from '../../core/services/staff-website.service';
import { EventItem, CalendarEvent } from '../../core/models/staff-website.models';

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './events.html',
  styleUrls: ['./events.scss']
})
export class Events implements OnInit {
  events: EventItem[] = [];
  calendarDays: { day: number; hasEvent: boolean; events: CalendarEvent[] }[] = [];
  currentMonth: string = '';
  currentYear: number = 2026;
  monthOffset: number = 0; // 0 = agosto, 1 = setembro, etc.

  constructor(private staffService: StaffWebsiteService) { }

  ngOnInit(): void {
    this.staffService.getUpcomingEvents().subscribe((data: EventItem[]) => {
      this.events = data;
    });
    this.staffService.getCalendarEvents().subscribe((data: CalendarEvent[]) => {
      this.buildCalendar(new Date(2026, 8, 1)); // começa em setembro de 2026
      this.loadCalendarEvents(data);
    });
  }

  buildCalendar(date: Date): void {
    const year = date.getFullYear();
    const month = date.getMonth();
    this.currentMonth = date.toLocaleDateString('pt-PT', { month: 'long', year: 'numeric' });
    const firstDay = new Date(year, month, 1).getDay(); // 0 = Domingo
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    this.calendarDays = [];
    for (let i = 0; i < firstDay; i++) {
      this.calendarDays.push({ day: 0, hasEvent: false, events: [] });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      this.calendarDays.push({ day: d, hasEvent: false, events: [] });
    }
  }

  loadCalendarEvents(events: CalendarEvent[]): void {
    for (const event of events) {
      const eventDate = new Date(event.date);
      if (eventDate.getFullYear() === 2026 && eventDate.getMonth() === 8) { // setembro
        const day = eventDate.getDate();
        const index = this.calendarDays.findIndex(d => d.day === day);
        if (index !== -1) {
          this.calendarDays[index].hasEvent = true;
          this.calendarDays[index].events.push(event);
        }
      }
    }
  }

  getEventIcon(type: string): string {
    switch(type) {
      case 'meeting': return 'fa-users';
      case 'training': return 'fa-book';
      case 'deadline': return 'fa-hourglass-half';
      default: return 'fa-calendar';
    }
  }

  formatDate(date: Date): string {
    return date.toLocaleDateString('pt-PT', { day: '2-digit', month: 'long', year: 'numeric' });
  }
}
