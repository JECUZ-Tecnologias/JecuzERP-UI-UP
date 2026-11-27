import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-paymentscurrentsalary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './current-salary.html',
  styleUrls: ['./current-salary.scss']
})
export class PaymentsCurrentSalary {
  title = 'Salário Atual';
}
