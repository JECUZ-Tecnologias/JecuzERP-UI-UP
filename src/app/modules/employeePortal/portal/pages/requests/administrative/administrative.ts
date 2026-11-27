import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-requestsadministrative',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './administrative.html',
  styleUrls: ['./administrative.scss']
})
export class RequestsAdministrative {
  title = 'Pedidos Administrativos';
}
