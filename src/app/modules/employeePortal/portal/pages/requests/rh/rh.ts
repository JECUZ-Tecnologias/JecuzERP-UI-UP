import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-requestsrh',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './rh.html',
  styleUrls: ['./rh.scss']
})
export class RequestsRH {
  title = 'Pedidos RH';
}
