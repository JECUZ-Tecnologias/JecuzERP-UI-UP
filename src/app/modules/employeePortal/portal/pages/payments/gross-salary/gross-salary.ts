import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-paymentsgrosssalary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gross-salary.html',
  styleUrls: ['./gross-salary.scss']
})
export class PaymentsGrossSalary {
  title = 'Salário Bruto';
}
