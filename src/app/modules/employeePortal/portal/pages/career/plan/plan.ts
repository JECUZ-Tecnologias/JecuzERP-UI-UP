import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-careerplan',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './plan.html',
  styleUrls: ['./plan.scss']
})
export class CareerPlan {
  title = 'Plano de Carreira';
}
