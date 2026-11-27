import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-careersalaryevolution',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './salary-evolution.html',
  styleUrls: ['./salary-evolution.scss']
})
export class CareerSalaryEvolution {
  title = 'Evolução Salarial';
}
