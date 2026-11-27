import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-vacationedit',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './edit.html',
  styleUrls: ['./edit.scss']
})
export class VacationEdit {
  title = 'Editar Pedido de Férias';
}
