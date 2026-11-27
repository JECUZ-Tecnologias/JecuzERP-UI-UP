import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-paymentssubsidies',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './subsidies.html',
  styleUrls: ['./subsidies.scss']
})
export class PaymentsSubsidies {
  title = 'Subsídios';
}
