import { Component, Input } from '@angular/core';

import { AoaCurrencyPipe } from '@core/shared/pipes/aoa-currency.pipe';

@Component({
  selector: 'app-individual-processing-table',
  imports: [AoaCurrencyPipe],
  templateUrl: './individual-processing-table.html',
  styleUrls: ['./individual-processing-table.scss'],
})
export class IndividualProcessingTable {
  @Input() rows: IndividualProcessing[] = [];
}

export interface IndividualProcessing {
  employeeName: string;
  organizationalUnit: string;
  costCenter: string;
  accountingAccount: string;
  value: number;
}
