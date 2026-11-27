import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-paymentsreceiptsmonthly',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './monthly.html',
  styleUrls: ['./monthly.scss']
})
export class PaymentsReceiptsMonthly {
  title = 'Recibos Mensais';
}
