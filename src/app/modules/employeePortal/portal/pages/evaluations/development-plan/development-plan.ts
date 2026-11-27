import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-evaluationsdevelopmentplan',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './development-plan.html',
  styleUrls: ['./development-plan.scss']
})
export class EvaluationsDevelopmentPlan {
  title = 'Plano de Desenvolvimento';
}
