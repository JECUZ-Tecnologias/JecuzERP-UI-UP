import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-documentsexpired',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './expired.html',
  styleUrls: ['./expired.scss']
})
export class DocumentsExpired {
  title = 'Documentos Expirados';
}
