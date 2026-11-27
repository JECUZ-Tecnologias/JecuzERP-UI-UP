import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-kpi-card',
  imports: [],
  templateUrl: './kpi-card.html',
  styleUrls: ['./kpi-card.scss'],
})
export class KpiCard {
  @Input() icon = 'info';
  @Input() title = '';
  @Input() value = '';

  get iconClass(): string {
    const map: Record<string, string> = {
      group: 'bi-people-fill',
      event: 'bi-calendar-event-fill',
      schedule: 'bi-clock-fill',
      info: 'bi-info-circle-fill',
      person: 'bi-person-fill',
      work: 'bi-briefcase-fill',
      money: 'bi-cash-stack',
      trending_up: 'bi-graph-up-arrow',
    };
    return map[this.icon] ?? 'bi-grid-fill';
  }
}
