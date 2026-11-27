import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-documentsregulations',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './regulations.html',
  styleUrls: ['./regulations.scss']
})
export class DocumentsRegulations {
  title = 'Regulamentos';
}
