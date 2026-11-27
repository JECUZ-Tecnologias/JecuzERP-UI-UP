import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-documentscontracts',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contracts.html',
  styleUrls: ['./contracts.scss']
})
export class DocumentsContracts {
  title = 'Contratos';
}
