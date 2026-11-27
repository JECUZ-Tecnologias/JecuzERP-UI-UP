import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-careerrolehistory',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './role-history.html',
  styleUrls: ['./role-history.scss']
})
export class CareerRoleHistory {
  title = 'Histórico de Funções';
}
