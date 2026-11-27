import { Component, Input, OnChanges, ViewChild } from '@angular/core';
import { ChartComponent, NgApexchartsModule } from 'ng-apexcharts';

export type BarChartOptions = {
  series: any;
  chart: any;
  xaxis: any;
  colors?: string[];
  title?: any;
  tooltip?: any;
  legend?: any;
  grid?: any;
  responsive?: any;
};

@Component({
  selector: 'app-bar-chart',
  standalone: true,
  imports: [NgApexchartsModule],
  templateUrl: './bar-chart.html',
  styleUrls: ['./bar-chart.scss'],
})
export class BarChart implements OnChanges {
  @ViewChild('chart') chart!: ChartComponent;
  @Input() series: number[] = [];
  @Input() categories: string[] = [];
  @Input() title = '';
  @Input() colors: string[] = [];

  public chartOptions: Partial<BarChartOptions> = {
    series: [{ name: 'Quantidade', data: [] }],
    chart: { type: 'bar', height: 200 },
    xaxis: { categories: [] },
    colors: [],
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
      colors: this.colors.length
        ? this.colors
        : ['#2196F3', '#03A9F4', '#0288D1'],
      title: { text: this.title, align: 'left', style: { fontSize: '14px' } },
    };

    setTimeout(() => {
      // @ts-ignore
      this.chart?.updateSeries(this.chartOptions.series, true);
    });
  }
}
