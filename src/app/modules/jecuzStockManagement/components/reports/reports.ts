import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LanguageService } from '../../services/laguagem.service';


interface Report {
  id: string;
  nameKey: string;
  descriptionKey: string;
  category: string;
  categoryLabelKey: string;
  icon: string;
  color: string;
  parameters: ReportParameter[];
  lastGenerated?: string;
  timesGenerated: number;
}

interface ReportParameter {
  name: string;
  labelKey: string;
  type: 'date' | 'daterange' | 'select' | 'text' | 'number';
  required: boolean;
  options?: { value: string; labelKey: string }[];
}

interface ReportTemplate {
  id: string;
  name: string;
  description: string;
  type: string;
  format: 'pdf' | 'excel' | 'csv' | 'html';
  schedule: string;
  recipients: string[];
  lastSent?: string;
  active: boolean;
}

interface CategoryOption {
  value: string;
  labelKey: string;
}

interface ScheduleOption {
  value: string;
  labelKey: string;
}

interface ReportTypeOption {
  value: string;
  labelKey: string;
}

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reports.html',
  styleUrls: ['./reports.scss']
})
export class Reports implements OnInit {
  // Stats
  totalReports: number = 0;
  reportsThisMonth: number = 0;
  scheduledReports: number = 0;
  categoriesCount: number = 0;

  // Lists
  reports: Report[] = [];
  filteredReports: Report[] = [];
  templates: ReportTemplate[] = [];
  filteredTemplates: ReportTemplate[] = [];

  // Filters
  searchTerm: string = '';
  categoryFilter: string = 'all';
  formatFilter: string = 'all';

  // Active tab
  activeTab: 'reports' | 'templates' = 'reports';

  // Modal control
  showReportModal: boolean = false;
  showTemplateModal: boolean = false;
  selectedReport: Report | null = null;
  reportParameters: any = {};

  // Date range
  dateFrom: string = '';
  dateTo: string = '';

  // Categories for filter
  reportCategories: CategoryOption[] = [
    { value: 'stock', labelKey: 'reports.category_stock' },
    { value: 'movements', labelKey: 'reports.category_movements' },
    { value: 'sales', labelKey: 'reports.category_sales' },
    { value: 'financial', labelKey: 'reports.category_financial' },
    { value: 'performance', labelKey: 'reports.category_performance' }
  ];

  // Report types for schedule
  reportTypes: ReportTypeOption[] = [
    { value: 'stock', labelKey: 'reports.type_stock' },
    { value: 'movements', labelKey: 'reports.type_movements' },
    { value: 'sales', labelKey: 'reports.type_sales' }
  ];

  // Schedule options
  scheduleOptions: ScheduleOption[] = [
    { value: 'daily', labelKey: 'reports.frequency_daily' },
    { value: 'weekly', labelKey: 'reports.frequency_weekly' },
    { value: 'monthly', labelKey: 'reports.frequency_monthly' },
    { value: 'quarterly', labelKey: 'reports.frequency_quarterly' }
  ];

  // Format options
  formatOptions = [
    { value: 'pdf', label: 'PDF', icon: 'bi bi-file-pdf' },
    { value: 'excel', label: 'Excel', icon: 'bi bi-file-excel' },
    { value: 'csv', label: 'CSV', icon: 'bi bi-file-text' },
    { value: 'html', label: 'HTML', icon: 'bi bi-file-code' }
  ];

  // Category colors
  categoryColors: { [key: string]: string } = {
    stock: '#10b981',
    movements: '#3b82f6',
    sales: '#f59e0b',
    financial: '#8b5cf6',
    performance: '#ef4444'
  };

  constructor(private languageService: LanguageService) {}

  ngOnInit(): void {
    this.loadReports();
    this.loadTemplates();
    this.updateStats();
  }

  translate(key: string): string {
    return this.languageService.translate(key);
  }

  loadReports(): void {
    this.reports = [
      {
        id: '1',
        nameKey: 'reports.stock_report_name',
        descriptionKey: 'reports.stock_report_desc',
        category: 'stock',
        categoryLabelKey: 'reports.category_stock',
        icon: 'bi bi-box',
        color: '#10b981',
        parameters: [
          { name: 'warehouse', labelKey: 'reports.param_warehouse', type: 'select', required: false, options: [
            { value: 'all', labelKey: 'common.all' },
            { value: '1', labelKey: 'warehouses.north' },
            { value: '2', labelKey: 'warehouses.south' },
            { value: '3', labelKey: 'warehouses.east' }
          ]},
          { name: 'status', labelKey: 'common.status', type: 'select', required: false, options: [
            { value: 'all', labelKey: 'common.all' },
            { value: 'normal', labelKey: 'status.normal' },
            { value: 'low', labelKey: 'status.low_stock' },
            { value: 'out', labelKey: 'status.out_of_stock' }
          ]}
        ],
        lastGenerated: '2024-03-26',
        timesGenerated: 45
      },
      {
        id: '2',
        nameKey: 'reports.movements_report_name',
        descriptionKey: 'reports.movements_report_desc',
        category: 'movements',
        categoryLabelKey: 'reports.category_movements',
        icon: 'bi bi-arrow-left-right',
        color: '#3b82f6',
        parameters: [
          { name: 'dateRange', labelKey: 'reports.param_period', type: 'daterange', required: true },
          { name: 'type', labelKey: 'reports.param_type', type: 'select', required: false, options: [
            { value: 'all', labelKey: 'common.all' },
            { value: 'entry', labelKey: 'movements.entry' },
            { value: 'output', labelKey: 'movements.output' },
            { value: 'transfer', labelKey: 'movements.transfer' }
          ]},
          { name: 'warehouse', labelKey: 'reports.param_warehouse', type: 'select', required: false, options: [
            { value: 'all', labelKey: 'common.all' },
            { value: '1', labelKey: 'warehouses.north' },
            { value: '2', labelKey: 'warehouses.south' }
          ]}
        ],
        lastGenerated: '2024-03-25',
        timesGenerated: 32
      }
    ];

    this.extractCategories();
    this.applyFilters();
  }

  loadTemplates(): void {
    this.templates = [
      {
        id: '1',
        name: 'Relat�rio Semanal de Stock',
        description: 'Envio autom�tico do relat�rio de stock todas as segundas',
        type: 'stock',
        format: 'pdf',
        schedule: 'weekly',
        recipients: ['admin@stockmanager.com', 'gerente@stockmanager.com'],
        lastSent: '2024-03-25',
        active: true
      },
      {
        id: '2',
        name: 'Relat�rio Mensal de Vendas',
        description: 'Envio mensal do relat�rio de vendas no primeiro dia do m�s',
        type: 'sales',
        format: 'excel',
        schedule: 'monthly',
        recipients: ['financeiro@stockmanager.com', 'diretor@stockmanager.com'],
        lastSent: '2024-03-01',
        active: true
      },
      {
        id: '3',
        name: 'Relat�rio Di�rio de Movimenta��es',
        description: 'Resumo di�rio das movimenta��es do dia anterior',
        type: 'movements',
        format: 'csv',
        schedule: 'daily',
        recipients: ['operador@stockmanager.com'],
        lastSent: '2024-03-26',
        active: true
      }
    ];
    this.applyTemplateFilters();
  }

  extractCategories(): void {
    const uniqueCategories = new Set(this.reports.map(r => r.category));
    this.categoriesCount = uniqueCategories.size;
  }

  updateStats(): void {
    this.totalReports = this.reports.length;
    const currentMonth = new Date().getMonth();
    this.reportsThisMonth = this.reports.filter(r => {
      if (r.lastGenerated) {
        const lastGenMonth = new Date(r.lastGenerated).getMonth();
        return lastGenMonth === currentMonth;
      }
      return false;
    }).length;
    this.scheduledReports = this.templates.filter(t => t.active).length;
  }

  applyFilters(): void {
    let filtered = [...this.reports];

    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(r =>
        this.translate(r.nameKey).toLowerCase().includes(term) ||
        this.translate(r.descriptionKey).toLowerCase().includes(term)
      );
    }

    if (this.categoryFilter !== 'all') {
      filtered = filtered.filter(r => r.category === this.categoryFilter);
    }

    this.filteredReports = filtered;
  }

  applyTemplateFilters(): void {
    let filtered = [...this.templates];

    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(t =>
        t.name.toLowerCase().includes(term) ||
        t.description.toLowerCase().includes(term)
      );
    }

    if (this.formatFilter !== 'all') {
      filtered = filtered.filter(t => t.format === this.formatFilter);
    }

    this.filteredTemplates = filtered;
  }

  resetFilters(): void {
    this.searchTerm = '';
    this.categoryFilter = 'all';
    this.formatFilter = 'all';
    this.applyFilters();
    this.applyTemplateFilters();
  }

  openReportModal(report: Report): void {
    this.selectedReport = report;
    this.reportParameters = {};
    this.showReportModal = true;
  }

  closeReportModal(): void {
    this.showReportModal = false;
    this.selectedReport = null;
    this.reportParameters = {};
  }

  generateReport(): void {
    if (this.selectedReport) {
      alert(this.translate('alerts.report_generated').replace('{name}', this.translate(this.selectedReport.nameKey)));
      this.closeReportModal();
    }
  }

  openTemplateModal(): void {
    this.showTemplateModal = true;
  }

  closeTemplateModal(): void {
    this.showTemplateModal = false;
  }

  saveTemplate(): void {
    alert(this.translate('alerts.schedule_saved'));
    this.closeTemplateModal();
  }

  toggleTemplateStatus(template: ReportTemplate): void {
    template.active = !template.active;
    this.updateStats();
  }

  deleteTemplate(template: ReportTemplate): void {
    if (confirm(this.translate('alerts.confirm_delete_template').replace('{name}', template.name))) {
      this.templates = this.templates.filter(t => t.id !== template.id);
      this.applyTemplateFilters();
      this.updateStats();
    }
  }

  exportReport(format: string): void {
    alert(this.translate('alerts.exporting_report').replace('{format}', format.toUpperCase()));
  }

  getFormatIcon(format: string): string {
    switch(format) {
      case 'pdf': return 'bi bi-file-pdf';
      case 'excel': return 'bi bi-file-excel';
      case 'csv': return 'bi bi-file-text';
      case 'html': return 'bi bi-file-code';
      default: return 'bi bi-file';
    }
  }

  getScheduleText(schedule: string): string {
    const option = this.scheduleOptions.find(s => s.value === schedule);
    return option ? this.translate(option.labelKey) : schedule;
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('pt-PT');
  }

  changeTab(tab: 'reports' | 'templates'): void {
    this.activeTab = tab;
  }
}




