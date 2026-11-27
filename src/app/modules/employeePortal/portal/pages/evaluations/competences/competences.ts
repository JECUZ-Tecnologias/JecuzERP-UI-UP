import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-evaluationscompetences',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './competences.html',
  styleUrls: ['./competences.scss']
})
export class EvaluationsCompetences {
  title = 'Competências';
}
