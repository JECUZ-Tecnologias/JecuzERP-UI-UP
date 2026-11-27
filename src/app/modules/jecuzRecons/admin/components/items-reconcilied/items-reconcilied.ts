import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReconciledItemDTO, ReconciledItemsService, ReconciliationStatsDTO } from '../services/ReconciledItemsService ';

@Component({
  selector: 'app-items-reconcilied',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './items-reconcilied.html',
  styleUrls: ['./items-reconcilied.scss']
})
export class ItemsReconcilied implements OnInit {
  
  // ========== DADOS ==========
  companyId = 1;
  reconciledItems: ReconciledItemDTO[] = [];
  filteredItems: ReconciledItemDTO[] = [];
  stats?: ReconciliationStatsDTO;
  selectedItem?: ReconciledItemDTO;

  // ========== FILTROS ==========
  searchTerm = '';
  selectedMatchType: string = 'all';
  startDate: string = '';
  endDate: string = '';
  showFilters = false;

  // ========== ESTADOS ==========
  loading = false;
  loadingStats = false;
  error = '';
  successMessage = '';

  // ========== PAGINAÇÃO ==========
  currentPage = 1;
  itemsPerPage = 10;
  totalItems = 0;

  // ========== TIPOS DE MATCH DISPONÍVEIS ==========
  matchTypes = [
    { value: 'all', label: 'Todos' },
    { value: 'PERFECT', label: 'Perfect Match' },
    { value: 'FEE', label: 'Bank Fee' },
    { value: 'PARTIAL', label: 'Partial' },
    { value: 'SPLIT', label: 'Split' },
    { value: 'MERGE', label: 'Merge' }
  ];

  constructor(private reconciledService: ReconciledItemsService) {}

  ngOnInit(): void {
    this.loadData();
  }

  // ========== CARREGAMENTO DE DADOS ==========

  loadData(): void {
    this.loadCompanyData(this.companyId);
    this.loadStats(this.companyId);
  }

  loadCompanyData(companyId: number): void {
    this.loading = true;
    this.error = '';
    
    this.reconciledService.getByCompany(companyId).subscribe({
      next: (data) => {
        this.reconciledItems = data;
        this.totalItems = data.length;
        this.applyFilters();
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erro ao carregar itens reconciliados: ' + err.message;
        this.loading = false;
        console.error(err);
      }
    });
  }

  loadStats(companyId: number): void {
    this.loadingStats = true;
    
    this.reconciledService.getStats(companyId).subscribe({
      next: (data) => {
        this.stats = data;
        this.loadingStats = false;
      },
      error: (err) => {
        console.error('Erro ao carregar estatísticas:', err);
        this.loadingStats = false;
      }
    });
  }

  loadItemById(matchId: number): void {
    this.loading = true;
    
    this.reconciledService.getById(matchId).subscribe({
      next: (item) => {
        this.selectedItem = item;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erro ao carregar item: ' + err.message;
        this.loading = false;
      }
    });
  }

  // ========== FILTROS E PESQUISA ==========

  applyFilters(): void {
    let filtered = [...this.reconciledItems];

    // Filtro por tipo de match
    if (this.selectedMatchType !== 'all') {
      filtered = filtered.filter(item => 
        item.matchType === this.selectedMatchType
      );
    }

    // Filtro por período
    if (this.startDate && this.endDate) {
      const start = new Date(this.startDate).getTime();
      const end = new Date(this.endDate).getTime();
      
      filtered = filtered.filter(item => {
        const itemDate = new Date(item.reconciledAt).getTime();
        return itemDate >= start && itemDate <= end;
      });
    }

    // Filtro por texto de pesquisa
    if (this.searchTerm.trim()) {
      const term = this.searchTerm.toLowerCase().trim();
      filtered = filtered.filter(item => 
        item.internalReference?.toLowerCase().includes(term) ||
        item.bankReference?.toLowerCase().includes(term) ||
        item.internalDescription?.toLowerCase().includes(term) ||
        item.externalDescription?.toLowerCase().includes(term) ||
        item.notes?.toLowerCase().includes(term)
      );
    }

    this.filteredItems = filtered;
    this.totalItems = filtered.length;
    this.currentPage = 1; // Reset para primeira página
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.selectedMatchType = 'all';
    this.startDate = '';
    this.endDate = '';
    this.applyFilters();
  }

  // ========== MÉTODOS DE BUSCA ESPECÍFICOS ==========

  searchByPeriod(): void {
    if (!this.startDate || !this.endDate) {
      this.error = 'Selecione data inicial e final';
      return;
    }

    this.loading = true;
    
    this.reconciledService.getByPeriod(this.startDate, this.endDate).subscribe({
      next: (data) => {
        this.reconciledItems = data;
        this.applyFilters();
        this.loading = false;
        this.successMessage = `Encontrados ${data.length} itens no período`;
      },
      error: (err) => {
        this.error = 'Erro na busca por período: ' + err.message;
        this.loading = false;
      }
    });
  }

  searchByMatchType(type: string): void {
    this.loading = true;
    
    this.reconciledService.getByMatchType(type).subscribe({
      next: (data) => {
        this.reconciledItems = data;
        this.applyFilters();
        this.loading = false;
        this.successMessage = `Encontrados ${data.length} itens do tipo ${type}`;
      },
      error: (err) => {
        this.error = 'Erro na busca por tipo: ' + err.message;
        this.loading = false;
      }
    });
  }
 
  searchByInternalId(internalId: number): void {
    if (!internalId) return;
    
    this.loading = true;
    
    this.reconciledService.getByInternalTransaction(internalId).subscribe({
      next: (data) => {
        this.reconciledItems = data;
        this.applyFilters();
        this.loading = false;
        this.successMessage = `Encontrados ${data.length} itens para transação interna ${internalId}`;
      },
      error: (err) => {
        this.error = 'Erro na busca por ID interno: ' + err.message;
        this.loading = false;
      }
    });
  }

  searchByExternalId(externalId: number): void {
    if (!externalId) return;
    
    this.loading = true;
    
    this.reconciledService.getByExternalEntry(externalId).subscribe({
      next: (data) => {
        this.reconciledItems = data;
        this.applyFilters();
        this.loading = false;
        this.successMessage = `Encontrados ${data.length} itens para entrada externa ${externalId}`;
      },
      error: (err) => {
        this.error = 'Erro na busca por ID externo: ' + err.message;
        this.loading = false;
      }
    });
  }

  searchByFileId(fileId: number): void {
    if (!fileId) return;
    
    this.loading = true;
    
    this.reconciledService.getByFile(fileId).subscribe({
      next: (data) => {
        this.reconciledItems = data;
        this.applyFilters();
        this.loading = false;
        this.successMessage = `Encontrados ${data.length} itens para arquivo ${fileId}`;
      },
      error: (err) => {
        this.error = 'Erro na busca por arquivo: ' + err.message;
        this.loading = false;
      }
    });
  }

  // ========== PAGINAÇÃO ==========

  get paginatedItems(): ReconciledItemDTO[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    return this.filteredItems.slice(start, end);
  }

  get totalPages(): number {
    return Math.ceil(this.totalItems / this.itemsPerPage);
  }

  changePage(page: number): void {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
  }

  // ========== UTILITÁRIOS ==========

  getMatchTypeClass(type: string): string {
    const classes: { [key: string]: string } = {
      'PERFECT': 'badge-success',
      'FEE': 'badge-warning',
      'PARTIAL': 'badge-info',
      'SPLIT': 'badge-primary',
      'MERGE': 'badge-secondary',
      'unmatched': 'badge-danger'
    };
    return classes[type] || 'badge-secondary';
  }

  formatCurrency(amount: number | undefined, currency: string | undefined): string {
    if (amount === undefined || amount === null) return '-';
    const formatter = new Intl.NumberFormat('pt-PT', {
      style: 'currency',
      currency: currency || 'AOA',
      minimumFractionDigits: 2
    });
    return formatter.format(amount);
  }

  formatDate(dateString: string): string {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-PT', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  getDifferenceClass(amount: number | undefined): string {
    if (!amount) return '';
    return amount > 0 ? 'text-danger' : amount < 0 ? 'text-success' : '';
  }

  viewDetails(item: ReconciledItemDTO): void {
    this.selectedItem = item;
  }

  closeDetails(): void {
    this.selectedItem = undefined;
  }

  refreshData(): void {
    this.loadData();
    this.successMessage = 'Dados atualizados com sucesso!';
    setTimeout(() => this.successMessage = '', 3000);
  }

  changeCompany(newCompanyId: number): void {
    this.companyId = newCompanyId;
    this.loadData();
  }
}