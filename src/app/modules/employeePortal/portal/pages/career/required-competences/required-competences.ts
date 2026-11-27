import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-careerrequiredcompetences',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './required-competences.html',
  styleUrls: ['./required-competences.scss']
})
export class CareerRequiredCompetences {
  title = 'Competências Necessárias';
}
