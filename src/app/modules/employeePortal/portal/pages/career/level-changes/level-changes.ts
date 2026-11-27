import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-careerlevelchanges',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './level-changes.html',
  styleUrls: ['./level-changes.scss']
})
export class CareerLevelChanges {
  title = 'Mudanças de Nível';
}
