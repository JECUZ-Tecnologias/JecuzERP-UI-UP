import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-vacationholidays',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './holidays.html',
  styleUrls: ['./holidays.scss']
})
export class VacationHolidays {
  title = 'Feriados';
}
