import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PayrollService } from '@core/services/payroll.service';
import { PayrollRunService } from '@core/services/payroll-run.service';
import { PayrollModel } from '@core/models/payroll.model';
import { ApiUtilsService } from '@core/shared/utils/api-utils.service';

@Component({
  selector: 'app-processing-management-table',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './processing-management-table.html',
  styleUrls: ['./processing-management-table.scss'],
})
export class ProcessingManagementTable implements OnInit {
  displayedColumns: string[] = [
    'cod',
    'ref',
    'data',
    'valor',
    'estado',
    'data_inicio',
    'data_fim',
    'actions',
  ];

  dataSource: PayrollModel[] = [];
  filteredDataSource: PayrollModel[] = [];

  loading = false;
  processingId: number | null = null;
  errorMessage: string | null = null;
  successMessage: string | null = null;

  // Variáveis para o Modal
  showDeleteModal: boolean = false;
  itemToDeleteId: number | string | null = null;
  isDeleting: boolean = false;

  constructor(
    private payrollService: PayrollService,
    private payrollRunService: PayrollRunService,
    private apiUtils: ApiUtilsService,
  ) {}

  ngOnInit(): void {
    this.loadPayrollData();
  }

  loadPayrollData(): void {
    this.loading = true;
    this.errorMessage = null;

    this.payrollService.getAll().subscribe({
      next: (response: any) => {
        const list = this.apiUtils.extractData(response);
        this.dataSource = list;
        this.filteredDataSource = list;
        this.loading = false;
      },
      error: (err) => {
        console.error('Erro ao carregar processamentos:', err);
        this.errorMessage = 'Erro ao carregar lista de processamentos.';
        this.loading = false;
      },
    });
  }

  refreshData(): void {
    this.loadPayrollData(); // Permanece na mesma página, apenas recarrega os dados da API
  }

  applyFilter(event: Event): void {
    const input =
      (event.target as HTMLInputElement)?.value?.toLowerCase() || '';

    if (!input) {
      this.filteredDataSource = this.dataSource;
      return;
    }
  }

  onView(element: any): void {
    console.log('Visualizar processamento:', element);
  }

  onProcess(element: any): void {
    if (!element?.id) return;

    this.errorMessage = null;
    this.successMessage = null;
    this.processingId = element.id;

    this.payrollRunService.startRun(element.id).subscribe({
      next: (response) => {
        this.successMessage = `Processamento #${element.id} iniciado com sucesso!`;
        this.processingId = null;
        this.refreshData(); // Permanece na mesma página
      },
      error: (err) => {
        console.error('Erro ao iniciar processamento:', err);
        this.errorMessage =
          err?.error?.message || 'Erro ao iniciar o processamento da folha.';
        this.processingId = null;
      },
    });
  }

  // -------------------------------------------------------------
  // Lógica do Cancelamento com Modal Visual
  // -------------------------------------------------------------
  onCancel(element: any): void {
    if (!element?.id) {
      this.errorMessage =
        'Não foi possível identificar o registo para cancelamento.';
      return;
    }

    this.errorMessage = null;
    this.successMessage = null;

    this.itemToDeleteId = element.id;
    this.showDeleteModal = true;
  }

  confirmCancellation(): void {
    if (!this.itemToDeleteId) return;

    this.isDeleting = true;

    // Chama o serviço de exclusão. O utilizador NÃO sai da página.
    this.payrollService.delete(this.itemToDeleteId).subscribe({
      next: () => {
        this.showDeleteModal = false;
        this.isDeleting = false;
        this.successMessage = 'Processamento cancelado com sucesso.';
        this.refreshData(); // Permanece na mesma página
      },
      error: (err) => {
        console.error('Erro ao cancelar:', err);
        this.isDeleting = false;
        this.errorMessage = 'Erro ao cancelar processamento.';
      },
    });
  }

  openForm(): void {
    console.log('Abrir formulário de cadastro');
  }

  getStatusClass(estado: string): string {
    switch (estado) {
      case 'Processado':
        return 'active';
      case 'Pendente':
        return 'leave';
      case 'Falha':
        return 'inactive';
      default:
        return '';
    }
  }

  canProcess(element: any): boolean {
    return element.estado === 'Pendente';
  }

  canCancel(element: any): boolean {
    return element.estado === 'Pendente' || element.estado === 'Processado';
  }
}
