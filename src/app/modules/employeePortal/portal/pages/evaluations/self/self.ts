import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-evaluationsself',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './self.html',
  styleUrls: ['./self.scss']
})
export class EvaluationsSelf {
  title = 'Autoavaliação';
}
