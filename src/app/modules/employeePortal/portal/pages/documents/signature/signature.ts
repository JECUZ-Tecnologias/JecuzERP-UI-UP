import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-documentssignature',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './signature.html',
  styleUrls: ['./signature.scss']
})
export class DocumentsSignature {
  title = 'Assinaturas';
}
