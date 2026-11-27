import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-vacationcancel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cancel.html',
  styleUrls: ['./cancel.scss']
})
export class VacationCancel {
  title = 'Cancelar Férias';
}
