import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-careercurrentrole',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './current-role.html',
  styleUrls: ['./current-role.scss']
})
export class CareerCurrentRole {
  title = 'Função Atual';
}
