import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-legaldisciplinaryactive',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './disciplinary-active.html',
  styleUrls: ['./disciplinary-active.scss']
})
export class LegalDisciplinaryActive {
  title = 'Processos Ativos';
}
