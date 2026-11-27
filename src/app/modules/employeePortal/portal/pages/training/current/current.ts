import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-trainingcurrent',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './current.html',
  styleUrls: ['./current.scss']
})
export class TrainingCurrent {
  title = 'Formações em Curso';
}
