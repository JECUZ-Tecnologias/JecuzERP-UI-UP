import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-legaldisciplinarynotifications',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './disciplinary-notifications.html',
  styleUrls: ['./disciplinary-notifications.scss']
})
export class LegalDisciplinaryNotifications {
  title = 'Notificações Disciplinares';
}
