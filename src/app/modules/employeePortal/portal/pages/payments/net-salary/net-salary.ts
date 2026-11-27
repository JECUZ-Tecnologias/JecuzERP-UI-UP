import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-paymentsnetsalary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './net-salary.html',
  styleUrls: ['./net-salary.scss']
})
export class PaymentsNetSalary {
  title = 'Salário Líquido';
}
