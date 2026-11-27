import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-evaluationsmanager',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './manager.html',
  styleUrls: ['./manager.scss']
})
export class EvaluationsManager {
  title = 'Avaliação do Gestor';
}
