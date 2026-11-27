import { Component, Input } from '@angular/core';

export interface SummaryItem {
  id?: string | number;
  title: string;
  subtitle?: string;
  value?: string | number;
  avatarUrl?: string;
}

@Component({
  selector: 'app-summary-widget',
  imports: [],
  templateUrl: './summary-widget.html',
  styleUrls: ['./summary-widget.scss'],
})
export class SummaryWidget {
  @Input() title = '';

  @Input() showChart = false;

  /** Lista de itens a mostrar */
  @Input() items: SummaryItem[] = [];

  /** Texto de rodapé / ação */
  @Input() actionLabel = 'Ver tudo';
}
