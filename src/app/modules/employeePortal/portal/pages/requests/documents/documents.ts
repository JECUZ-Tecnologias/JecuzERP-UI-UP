import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-requestsdocuments',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './documents.html',
  styleUrls: ['./documents.scss']
})
export class RequestsDocuments {
  title = 'Pedidos de Documentos';
}
