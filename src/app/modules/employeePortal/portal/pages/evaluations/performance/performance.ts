import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-evaluationsperformance',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './performance.html',
  styleUrls: ['./performance.scss']
})
export class EvaluationsPerformance {
  title = 'Avaliação de Desempenho';
}
