import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-requestscompleted',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './completed.html',
  styleUrls: ['./completed.scss']
})
export class RequestsCompleted {
  title = 'Pedidos Concluídos';
}
