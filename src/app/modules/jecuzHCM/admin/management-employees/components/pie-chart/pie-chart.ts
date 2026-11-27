import {
  Component,
  Input,
  OnChanges,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { ChartComponent, NgApexchartsModule } from 'ng-apexcharts';

import {
  ApexNonAxisChartSeries,
  ApexResponsive,
  ApexChart,
} from 'ng-apexcharts';

export type ChartOptions = {
  series: ApexNonAxisChartSeries | any;
  chart: ApexChart | any;
  responsive: ApexResponsive[] | any;
  labels: any;
  colors?: string[];
  title?: any;
  tooltip?: any;
  legend?: any;
  grid?: any;
};

@Component({
  selector: 'app-pie-chart',
  standalone: true,
  imports: [NgApexchartsModule],
  templateUrl: './pie-chart.html',
  styleUrls: ['./pie-chart.scss'],
})
export class PieChart implements OnChanges {
  @ViewChild('chart') chart!: ChartComponent;

  // Inputs que o pai vai fornecer
  @Input() series: number[] = [];
  @Input() labels: string[] = [];
  @Input() donut = true; // opção para donut/pie
  @Input() title = '';
  @Input() colors: string[] = [];

  public chartOptions: Partial<ChartOptions> = {
    series: [],
    chart: { type: 'donut', height: 200 },
    labels: [],
    colors: [],
    title: { text: '', align: 'left', style: { fontSize: '14px' } },
    legend: { position: 'bottom' } as any,
    tooltip: { enabled: true } as any,
    grid: { padding: { bottom: 12 } } as any,
    responsive: [
      {
        breakpoint: 480,
        options: { chart: { height: 160 }, legend: { position: 'bottom' } },
      },
    ],
  };

  ngOnChanges(): void {
    this.chartOptions = {
      ...this.chartOptions,
      series: this.series,
      labels: this.labels,
      colors: this.colors.length
        ? this.colors
        : ['#4CAF50', '#F44336', '#FF9800'],
      title: { text: this.title, align: 'left', style: { fontSize: '14px' } },
      chart: { type: this.donut ? 'donut' : 'pie', height: 220 },
    };

    if (this.chart) {
      this.chart.updateOptions(this.chartOptions);
    }
  }
}
