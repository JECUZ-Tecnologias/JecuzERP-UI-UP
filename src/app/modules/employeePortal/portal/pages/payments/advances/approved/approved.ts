import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-paymentsadvancesapproved',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './approved.html',
  styleUrls: ['./approved.scss']
})
export class PaymentsAdvancesApproved {
  title = 'Adiantamentos Aprovados';
}
