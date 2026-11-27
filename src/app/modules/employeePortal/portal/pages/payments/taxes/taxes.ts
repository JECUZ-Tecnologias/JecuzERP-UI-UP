import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-paymentstaxes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './taxes.html',
  styleUrls: ['./taxes.scss']
})
export class PaymentsTaxes {
  title = 'Impostos';
}
