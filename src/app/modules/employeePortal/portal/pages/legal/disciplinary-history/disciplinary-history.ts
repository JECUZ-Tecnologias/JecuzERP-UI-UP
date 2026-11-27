import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-legaldisciplinaryhistory',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './disciplinary-history.html',
  styleUrls: ['./disciplinary-history.scss']
})
export class LegalDisciplinaryHistory {
  title = 'Histórico de Processos';
}
