import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-paymentssalaryhistory',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './salary-history.html',
  styleUrls: ['./salary-history.scss']
})
export class PaymentsSalaryHistory {
  title = 'Histórico Salarial';
}
