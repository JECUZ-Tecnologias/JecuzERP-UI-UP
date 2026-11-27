import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profileemergency',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './emergency.html',
  styleUrls: ['./emergency.scss']
})
export class ProfileEmergency {
  title = 'Contactos de Emergência';
}
