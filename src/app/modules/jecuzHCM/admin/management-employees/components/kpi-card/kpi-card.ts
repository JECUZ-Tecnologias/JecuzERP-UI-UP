import { Component, Input } from '@angular/core';

import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-kpi-card',
  imports: [MatCardModule, MatIconModule],
  templateUrl: './kpi-card.html',
  styleUrls: ['./kpi-card.scss'],
})
export class KpiCard {
  @Input() icon = 'info';
  @Input() title = '';
  @Input() value = '';
}
