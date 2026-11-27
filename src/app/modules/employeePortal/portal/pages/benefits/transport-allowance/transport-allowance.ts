import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-benefitstransportallowance',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './transport-allowance.html',
  styleUrls: ['./transport-allowance.scss']
})
export class BenefitsTransportAllowance {
  title = 'Subsídio de Transporte';
}
