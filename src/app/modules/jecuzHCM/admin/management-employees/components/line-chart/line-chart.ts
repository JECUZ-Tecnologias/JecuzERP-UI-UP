import { Component, Input, OnChanges, ViewChild } from '@angular/core';
import { ChartComponent, NgApexchartsModule } from 'ng-apexcharts';

export type LineChartOptions = {
  series: any;
  chart: any;
  xaxis: any;
  colors?: string[];
  title?: any;
  tooltip?: any;
  legend?: any;
  grid?: any;
  stroke?: any;
  responsive?: any;
};

@Component({
  selector: 'app-line-chart',
  standalone: true,
  imports: [NgApexchartsModule],
  templateUrl: './line-chart.html',
  styleUrls: ['./line-chart.scss'],
})
export class LineChart implements OnChanges {
  @ViewChild('chart') chart!: ChartComponent;
  @Input() series: number[] = [];
  @Input() categories: string[] = [];
  @Input() title = '';
  @Input() colors: string[] = [];

  public chartOptions: Partial<LineChartOptions> = {
    series: [{ name: 'Quantidade', data: [] }],
    chart: { type: 'line', height: 200 },
    xaxis: { categories: [] },
    colors: [],
    stroke: { curve: 'smooth' },
    title: { text: '', align: 'left', style: { fontSize: '14px' } } as any,
    tooltip: { enabled: true } as any,
    grid: { padding: { bottom: 18 } } as any,
    responsive: [{ breakpoint: 480, options: { chart: { height: 160 } } }],
  };

  ngOnChanges(): void {
    this.chartOptions = {
      ...this.chartOptions,
      series: [{ name: 'Quantidade', data: this.series }],
      xaxis: { categories: this.categories },
      colors: this.colors.length ? this.colors : ['#673AB7', '#9C27B0'],
      title: { text: this.title, align: 'left', style: { fontSize: '14px' } },
    };

    setTimeout(() => {
      // @ts-ignore
      this.chart?.updateSeries(this.chartOptions.series, true);
    });
  }
}
