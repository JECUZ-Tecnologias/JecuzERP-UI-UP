import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-benefitslifeinsurance',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './life-insurance.html',
  styleUrls: ['./life-insurance.scss']
})
export class BenefitsLifeInsurance {
  title = 'Seguro de Vida';
}
