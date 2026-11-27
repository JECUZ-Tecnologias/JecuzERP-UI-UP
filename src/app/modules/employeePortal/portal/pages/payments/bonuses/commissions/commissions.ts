import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-paymentsbonusescommissions',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './commissions.html',
  styleUrls: ['./commissions.scss']
})
export class PaymentsBonusesCommissions {
  title = 'Comissões';
}
