import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-benefitshealthinsurance',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './health-insurance.html',
  styleUrls: ['./health-insurance.scss']
})
export class BenefitsHealthInsurance {
  title = 'Seguro de Saúde';
}
