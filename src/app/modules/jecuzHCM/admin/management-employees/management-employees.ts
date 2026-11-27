import { Component, OnInit, signal } from '@angular/core';

import { PieChart } from './components/pie-chart/pie-chart';
import { BarChart } from './components/bar-chart/bar-chart';
import { LineChart } from './components/line-chart/line-chart';
import { EmployeesTable } from './components/employees-table/employees-table';
import { Router } from '@angular/router';
import { PersonService } from '@core/services/person.service';
import { PersonModel } from '@core/models/person.model';
import { ApiUtilsService } from '@core/shared/utils/api-utils.service';

@Component({
  selector: 'app-management-employees',
  standalone: true,
  imports: [PieChart, BarChart, LineChart, EmployeesTable],
  templateUrl: './management-employees.html',
  styleUrl: './management-employees.scss',
})
export class ManagementEmployees implements OnInit {
  public apiResponse: any = null;
  public allEmployees: PersonModel[] = [];
  public isLoading = true;
  public errorMessage = '';
  private currentPageSize = 7;
  private currentPage = 0;
  private totalRealElements = 0;

  // Dados exclusivos para o gráfico de estado (Donut)
  public statusChartData = signal({
    labels: ['Ativos', 'Inativos', 'Férias', 'Suspensos'],
    values: [500, 150, 80, 20],
  });

  // Dados para o gráfico de barras (Departamentos)
  public departmentChartData = signal({
    categories: ['TI', 'Vendas', 'RH', 'Financeiro'],
    values: [340, 200, 120, 85],
  });

  // Dados para o gráfico de linhas (Contratações Mensais)
  public hiresChartData = signal({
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

  // Variáveis para o modal de exclusão
  public isDeleteModalOpen = false;
  public employeeToDelete: any = null;

  constructor(
    private router: Router,
    private personService: PersonService,
    private apiUtils: ApiUtilsService,
  ) {}

  get chartLabels(): string[] {
    return this.statusChartData().labels;
  }
  get chartSeries(): number[] {
    return this.statusChartData().values;
  }
  get deptLabels(): string[] {
    return this.departmentChartData().categories;
  }
  get deptSeries(): number[] {
    return this.departmentChartData().values;
  }
  get hiresLabels(): string[] {
    return this.hiresChartData().categories;
  }
  get hiresSeries(): number[] {
    return this.hiresChartData().values;
  }

  ngOnInit(): void {
    this.loadDashboardData();
  }

  private loadDashboardData(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.personService.getAll().subscribe({
      next: (response: any) => {
        console.log('📦 Resposta da API:', response);

        this.allEmployees = this.apiUtils.extractData<PersonModel>(response);

        console.log('👥 Colaboradores carregados:', this.allEmployees);

        this.updateChartsFromData(this.allEmployees);

        this.isLoading = false;
      },

      error: (error) => {
        console.error('❌ Erro ao carregar colaboradores:', error);

        this.errorMessage = 'Erro ao carregar colaboradores. Tente novamente.';

        this.allEmployees = [];
        this.isLoading = false;
      },
    });
  }

  private processEmployees(): void {
    const totalElements = this.totalRealElements; // Usa o total REAL (22)
    const pageSize = this.currentPageSize;
    const pageNumber = this.currentPage;

    // Calcula os dados da página atual a partir dos dados disponíveis
    const start = pageNumber * pageSize;
    const end = Math.min(start + pageSize, this.allEmployees.length);
    const pageContent = this.allEmployees.slice(start, end);
    const totalPages = Math.ceil(totalElements / pageSize) || 1;

    this.apiResponse = {
      success: true,
      data: {
        content: pageContent,
        totalElements: totalElements, // 22
        totalPages: totalPages,
        size: pageSize,
        number: pageNumber,
        pageable: {
          pageNumber: pageNumber,
          pageSize: pageSize,
          sort: [],
          offset: start,
          unpaged: false,
          paged: true,
        },
        last: pageNumber >= totalPages - 1,
        first: pageNumber === 0,
        numberOfElements: pageContent.length,
        empty: pageContent.length === 0,
        sort: [],
      },
      messages: [],
      timestamp: new Date().toISOString(),
      metadata: {
        totalElements: totalElements, // 22
        totalPages: totalPages,
        currentPage: pageNumber,
        pageSize: pageSize,
        executionTime: 0,
        version: null,
        environment: null,
        additionalInfo: null,
      },
    };

    this.isLoading = false;
    this.updateChartsFromData(this.allEmployees);
  }

  private updateChartsFromData(employees: any[]): void {
    if (!employees || employees.length === 0) return;

    const activeCount = employees.filter((e) => !e.isDeleted).length;
    const inactiveCount = employees.filter((e) => e.isDeleted).length;

    this.setStatusChartData(
      ['Ativos', 'Inativos'],
      [activeCount, inactiveCount],
    );
  }

  public onPageChange(event: { page: number; size: number }): void {
    console.log('📄 Mudança de página:', event);

    this.currentPage = event.page || 0;
    this.currentPageSize = event.size || 7;

    // Recria o response com a nova página
    if (this.allEmployees.length > 0) {
      this.processEmployees();
    }
  }

  public confirmDelete(employee: any): void {
    this.employeeToDelete = employee;
    this.isDeleteModalOpen = true;
  }

  public executeDelete(): void {
    if (!this.employeeToDelete) return;

    this.personService.delete(this.employeeToDelete.id).subscribe({
      next: () => {
        this.isDeleteModalOpen = false;
        this.employeeToDelete = null;
        this.loadDashboardData();
      },
      error: (err) => {
        console.error('Erro ao eliminar colaborador:', err);
        alert('Erro ao eliminar colaborador. Tente novamente.');
      },
    });
  }

  public updateStatusSeries(index: number, amount: number): void {
    this.statusChartData.update((currentData) => {
      const values = [...currentData.values];
      if (index >= 0 && index < values.length) {
        values[index] += amount;
      }
      return { ...currentData, values };
    });
  }

  public setStatusChartData(labels: string[], values: number[]): void {
    this.statusChartData.set({ labels, values });
  }
}
