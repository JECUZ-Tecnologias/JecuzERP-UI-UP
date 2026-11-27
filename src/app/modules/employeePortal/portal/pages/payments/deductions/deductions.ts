import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-paymentsdeductions',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './deductions.html',
  styleUrls: ['./deductions.scss']
})
export class PaymentsDeductions {
  title = 'Deduções';
}
