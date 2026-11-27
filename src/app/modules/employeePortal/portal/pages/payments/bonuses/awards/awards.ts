import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-paymentsbonusesawards',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './awards.html',
  styleUrls: ['./awards.scss']
})
export class PaymentsBonusesAwards {
  title = 'Prémios';
}
