import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-paymentsadvancesrejected',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './rejected.html',
  styleUrls: ['./rejected.scss']
})
export class PaymentsAdvancesRejected {
  title = 'Adiantamentos Rejeitados';
}
