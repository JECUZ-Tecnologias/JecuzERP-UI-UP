import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-benefitsmealallowance',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './meal-allowance.html',
  styleUrls: ['./meal-allowance.scss']
})
export class BenefitsMealAllowance {
  title = 'Subsídio de Alimentação';
}
