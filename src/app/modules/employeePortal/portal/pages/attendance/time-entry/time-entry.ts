import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AttendanceService } from '../../../../core/services/attendance.service';
import { TodayClock } from '../../../../core/models/attendance.model';

@Component({
  selector: 'app-time-entry',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './time-entry.html',
  styleUrls: ['./time-entry.scss']
})
export class TimeEntry implements OnInit, OnDestroy {

  today!: TodayClock;
  currentTime = new Date();
  private timer: any;

  constructor(private service: AttendanceService) { }

  ngOnInit(): void {
    this.service.getTodayClock().subscribe(data => this.today = data);
    this.timer = setInterval(() => this.currentTime = new Date(), 1000);
  }

  ngOnDestroy(): void {
    if (this.timer) clearInterval(this.timer);
  }

  formatTime(date: Date): string {
    return date.toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }

  formatDate(date: Date): string {
    return date.toLocaleDateString('pt-PT', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' });
  }

  formatMinutes(mins: number): string {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return h + 'h ' + m.toString().padStart(2, '0') + 'm';
  }

  get now(): string {
    return new Date().toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' });
  }

  clockIn():  void { this.service.registerClockIn(this.now); }
  clockOut(): void { this.service.registerClockOut(this.now); }
  intervalStart(): void { this.service.registerIntervalStart(this.now); }
  intervalEnd(): void { this.service.registerIntervalEnd(this.now); }
}