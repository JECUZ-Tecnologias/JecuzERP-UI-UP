import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-paymentsadvancespending',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pending.html',
  styleUrls: ['./pending.scss']
})
export class PaymentsAdvancesPending {
  title = 'Adiantamentos Pendentes';
}
