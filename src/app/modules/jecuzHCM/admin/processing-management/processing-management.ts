import { Component, signal } from '@angular/core';
import { PieChart } from '../management-employees/components/pie-chart/pie-chart';
import { BarChart } from '../management-employees/components/bar-chart/bar-chart';
import { LineChart } from '../management-employees/components/line-chart/line-chart';
import { ProcessingManagementTable } from './processing-management-table/processing-management-table';

@Component({
  selector: 'app-processing-management',
  imports: [PieChart, BarChart, LineChart, ProcessingManagementTable],
  templateUrl: './processing-management.html',
  styleUrl: './processing-management.scss',
})
export class ProcessingManagement {
  // Dados EXCLUSIVOS para o gráfico (são diferentes dos KPIs)
  chartData = signal({
    labels: ['Pendentes', 'Processados', 'Falha'],
    values: [500, 150, 80],
  });

  // getters para ligar diretamente aos Inputs do filho
  get chartLabels(): string[] {
    return this.chartData().labels;
  }

  get chartSeries(): number[] {
    return this.chartData().values;
  }

  // exemplo: actualiza os dados do gráfico (o filho vai receber via Input e actualizar)
  addToSeries(index: number, amount: number) {
    this.chartData.update((cd) => {
      const values = [...cd.values];
      if (index >= 0 && index < values.length)
        values[index] = values[index] + amount;
      return { ...cd, values };
    });
  }

  // exemplo: substitui completamente os dados do gráfico
  setChartData(labels: string[], values: number[]) {
    this.chartData.set({ labels, values });
  }

  // dados para bar (departamentos)
  departmentData = signal({
    categories: ['TI', 'Vendas', 'RH', 'Financeiro'],
    values: [340, 200, 120, 85],
  });

  get deptLabels(): string[] {
    return this.departmentData().categories;
  }
  get deptSeries(): number[] {
    return this.departmentData().values;
  }

  // dados para line (contratações mensais)
  hiresData = signal({
    categories: [
      'Jan',
      'Fev',
      'Mar',
      'Abr',
      'Mai',
      'Jun',
      'Jul',
      'Ago',
      'Set',
      'Out',
      'Nov',
      'Dez',
    ],
    values: [5, 8, 12, 7, 10, 9, 11, 14, 8, 13, 6, 4],
  });

  get hiresLabels(): string[] {
    return this.hiresData().categories;
  }
  get hiresSeries(): number[] {
    return this.hiresData().values;
  }
}
