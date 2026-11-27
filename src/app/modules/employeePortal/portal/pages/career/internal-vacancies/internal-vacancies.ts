import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-careerinternalvacancies',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './internal-vacancies.html',
  styleUrls: ['./internal-vacancies.scss']
})
export class CareerInternalVacancies {
  title = 'Vagas Internas';
}
