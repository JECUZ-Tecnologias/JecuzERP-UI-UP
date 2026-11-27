import { Component, Input } from '@angular/core';

import { AoaCurrencyPipe } from '@core/shared/pipes/aoa-currency.pipe';

@Component({
  selector: 'app-schedule-processing-table',
  imports: [AoaCurrencyPipe],
  templateUrl: './schedule-processing-table.html',
  styleUrls: ['./schedule-processing-table.scss'],
})
export class ScheduleProcessingTable {
  @Input() rows: ScheduleProcessing[] = [];
}

export interface ScheduleProcessing {
  organizationalUnit: string;
  costCenter: string;
  accountingAccount: string;
  value: number;
}
