import { AfterViewInit, Component, ElementRef, HostListener, OnInit, Renderer2, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BranchService } from '../../core/services/branch.service';
import { TaxService } from '../../core/services/tax.service';
import { CostCenterService } from '../../core/services/cost-center.service';
import { StockNotificationService } from '../../core/services/stock-notification.service';
import { BranchModel, BranchRequest } from '../../core/models/branch.model';
import { TaxModel, TaxRequest } from '../../core/models/tax.model';
import { CostCenterModel, CostCenterRequest } from '../../core/models/cost-center.model';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settings.html',
  styleUrls: ['./settings.scss'],
})
export class Settings implements OnInit, AfterViewInit {
  private readonly branchService = inject(BranchService);
  private readonly taxService = inject(TaxService);
  private readonly costCenterService = inject(CostCenterService);
  private readonly notification = inject(StockNotificationService);
  private readonly renderer = inject(Renderer2);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly router = inject(Router);

  activeTab: 'general' | 'branches' | 'taxes' | 'costCenters' | 'notifications' = 'general';

  // General settings
  settings = {
    companyName: 'Jecuz Tecnologias',
    nif: '5001234567',
    email: 'suporte@stockmanager.com',
    phone: '+244 923 456 789',
    emailAlerts: true,
    lowStockAlerts: true,
  };

  // Branches CRUD state
  branches: BranchModel[] = [];
  branchSearchTerm = '';
  branchCurrentPage = 0;
  branchPageSize = 10;
  branchTotalPages = 0;
  branchTotalElements = 0;
  isLoadingBranches = false;

  showBranchModal = false;
  isEditingBranch = false;
  currentBranch: BranchRequest = this.getEmptyBranch();

  // Taxes CRUD state
  taxes: TaxModel[] = [];
  taxSearchTerm = '';
  taxCompoundFilter: 'all' | 'compound' | 'simple' = 'all';
  isLoadingTaxes = false;
  showTaxModal = false;
  isEditingTax = false;
  currentTax: TaxRequest = this.getEmptyTax();

  // Cost Centers CRUD state
  costCenters: CostCenterModel[] = [];
  costCenterSearchTerm = '';
  isLoadingCostCenters = false;
  showCostCenterModal = false;
  isEditingCostCenter = false;
  currentCostCenter: CostCenterRequest = this.getEmptyCostCenter();

  ngAfterViewInit(): void {
    this.removeShellGutters();
  }

  /** Só visual: anula o padding do layout para o fundo ocupar 100% da largura e altura. */
  @HostListener('window:resize')
  removeShellGutters(): void {
    const host = this.host.nativeElement;
    const sides: [string, string][] = [['top', '--pad-t'], ['right', '--pad-r'], ['bottom', '--pad-b'], ['left', '--pad-l']];
    for (const [side, prop] of sides) {
      let el = host.parentElement;
      let value = 0;
      while (el && el !== document.body) {
        const v = parseFloat(getComputedStyle(el).getPropertyValue(`padding-${side}`)) || 0;
        if (v > 0) { value = v; break; }
        el = el.parentElement;
      }
      host.style.setProperty(prop, `${value}px`);
    }
  }

  ngOnInit(): void {
    this.syncTabWithRoute();
    const saved = localStorage.getItem('settings');
    if (saved) {
      try {
        this.settings = JSON.parse(saved);
      } catch {
        // use default
      }
    }
    this.loadBranches();
    this.loadTaxes();
    this.loadCostCenters();
  }

  syncTabWithRoute(): void {
    const url = (this.router.url || '').split('?')[0].split('#')[0];
    if (url.endsWith('/branches')) {
      this.activeTab = 'branches';
    } else if (url.endsWith('/taxes')) {
      this.activeTab = 'taxes';
    } else if (url.endsWith('/cost-centers')) {
      this.activeTab = 'costCenters';
    }
  }

  saveAll(): void {
    localStorage.setItem('settings', JSON.stringify(this.settings));
    this.notification.success('Configurações gerais salvas com sucesso!');
  }

  // ---------------------------------------------------------------------------
  // Branches CRUD
  // ---------------------------------------------------------------------------
  loadBranches(): void {
    this.isLoadingBranches = true;
    const params: Record<string, any> = {
      page: this.branchCurrentPage,
      size: this.branchPageSize,
    };

    if (this.branchSearchTerm) {
      params['branchName'] = this.branchSearchTerm;
    }

    this.branchService.load(params).subscribe({
      next: (res) => {
        this.branches = res.content || [];
        this.branchTotalPages = res.totalPages || 0;
        this.branchTotalElements = res.totalElements || 0;
        this.isLoadingBranches = false;
      },
      error: () => {
        this.isLoadingBranches = false;
        this.notification.error('Não foi possível carregar as filiais.');
      },
    });
  }

  getEmptyBranch(): BranchRequest {
    return {
      branchName: '',
      phone: '',
      email: '',
      address: '',
      taxNumber: '',
      nisaNumber: '',
      isHeadquarter: true,
    };
  }

  openBranchModal(b?: BranchModel): void {
    this.isEditingBranch = !!b;
    this.currentBranch = b ? { ...b } : this.getEmptyBranch();
    this.showBranchModal = true;
    this.renderer.addClass(document.body, 'scroll-lock');
  }

  closeBranchModal(): void {
    this.showBranchModal = false;
    this.renderer.removeClass(document.body, 'scroll-lock');
  }

  saveBranch(): void {
    if (!this.currentBranch.branchName?.trim()) {
      this.notification.error('Por favor, informe o nome da filial.');
      return;
    }

    this.branchService.save(this.currentBranch).subscribe({
      next: () => {
        this.notification.success(
          this.isEditingBranch ? 'Filial atualizada com sucesso!' : 'Filial criada com sucesso!'
        );
        this.closeBranchModal();
        this.loadBranches();
      },
      error: (err) => {
        this.notification.error(err, 'Não foi possível salvar a filial.');
      },
    });
  }

  deleteBranch(b: BranchModel): void {
    if (!b.id) return;
    if (confirm(`Deseja realmente excluir a filial "${b.branchName}"?`)) {
      this.branchService.delete(b.id).subscribe({
        next: () => {
          this.notification.success('Filial excluída com sucesso!');
          this.loadBranches();
        },
        error: (err) => this.notification.error(err, 'Erro ao excluir filial.'),
      });
    }
  }

  changeBranchPage(newPage: number): void {
    if (newPage >= 0 && newPage < this.branchTotalPages) {
      this.branchCurrentPage = newPage;
      this.loadBranches();
    }
  }

  // KPI & Filter helpers
  get totalBranchesCount(): number {
    return this.branchTotalElements || this.branches.length;
  }

  get headquarterBranchesCount(): number {
    return this.branches.filter((b) => b.isHeadquarter).length;
  }

  get regularBranchesCount(): number {
    return this.branches.filter((b) => !b.isHeadquarter).length;
  }

  resetBranchFilters(): void {
    this.branchSearchTerm = '';
    this.branchCurrentPage = 0;
    this.loadBranches();
  }

  get filteredTaxes(): TaxModel[] {
    const term = this.taxSearchTerm.trim().toLowerCase();
    return this.taxes.filter((t) => {
      const matchesTerm =
        !term ||
        (t.taxName || '').toLowerCase().includes(term) ||
        this.translateTaxType(t.taxType).toLowerCase().includes(term) ||
        String(t.rate ?? '').includes(term);
      const matchesCompound =
        this.taxCompoundFilter === 'all' ||
        (this.taxCompoundFilter === 'compound' && !!t.isCompound) ||
        (this.taxCompoundFilter === 'simple' && !t.isCompound);
      return matchesTerm && matchesCompound;
    });
  }

  get compoundTaxesCount(): number {
    return this.taxes.filter((t) => t.isCompound).length;
  }

  get averageTaxRate(): string {
    if (this.taxes.length === 0) return '0';
    const avg = this.taxes.reduce((sum, t) => sum + (Number(t.rate) || 0), 0) / this.taxes.length;
    return avg.toFixed(1);
  }

  resetTaxFilters(): void {
    this.taxSearchTerm = '';
    this.taxCompoundFilter = 'all';
    this.loadTaxes();
  }

  get filteredCostCenters(): CostCenterModel[] {
    const term = this.costCenterSearchTerm.trim().toLowerCase();
    if (!term) return this.costCenters;
    return this.costCenters.filter(
      (c) =>
        (c.code || '').toLowerCase().includes(term) ||
        (c.description || '').toLowerCase().includes(term)
    );
  }

  resetCostCenterFilters(): void {
    this.costCenterSearchTerm = '';
    this.loadCostCenters();
  }

  // ---------------------------------------------------------------------------
  // Taxes CRUD
  // ---------------------------------------------------------------------------
  loadTaxes(): void {
    this.isLoadingTaxes = true;
    this.taxService.load({ size: 100 }).subscribe({
      next: (res) => {
        this.taxes = res.content || [];
        this.isLoadingTaxes = false;
      },
      error: () => {
        this.isLoadingTaxes = false;
      },
    });
  }

  getEmptyTax(): TaxRequest {
    return {
      taxName: 'IVA Padrão',
      taxType: 'VAT',
      rate: 14,
      isCompound: false,
    };
  }

  openTaxModal(t?: TaxModel): void {
    this.isEditingTax = !!t;
    this.currentTax = t ? { ...t } : this.getEmptyTax();
    this.showTaxModal = true;
    this.renderer.addClass(document.body, 'scroll-lock');
  }

  closeTaxModal(): void {
    this.showTaxModal = false;
    this.renderer.removeClass(document.body, 'scroll-lock');
  }

  saveTax(): void {
    if (!this.currentTax.taxName?.trim()) {
      this.notification.error('Informe o nome da taxa/imposto.');
      return;
    }
    this.taxService.save(this.currentTax).subscribe({
      next: () => {
        this.notification.success('Taxa/Imposto salvo com sucesso!');
        this.closeTaxModal();
        this.loadTaxes();
      },
      error: (err) => this.notification.error(err, 'Erro ao salvar imposto.'),
    });
  }

  deleteTax(t: TaxModel): void {
    if (!t.id) return;
    if (confirm(`Excluir taxa "${t.taxName}"?`)) {
      this.taxService.delete(t.id).subscribe({
        next: () => {
          this.notification.success('Taxa excluída com sucesso!');
          this.loadTaxes();
        },
        error: (err) => this.notification.error(err, 'Erro ao excluir taxa.'),
      });
    }
  }

  translateTaxType(type?: string): string {
    const map: Record<string, string> = {
      VAT: 'IVA',
      SALES_TAX: 'Imposto de Venda',
      WITHHOLDING: 'Retenção na Fonte',
      EXCISE: 'Imposto de Consumo',
      percentage: 'Percentagem',
      fixed: 'Fixo',
    };
    return type ? map[type] || type : 'IVA';
  }

  // ---------------------------------------------------------------------------
  // Cost Centers CRUD
  // ---------------------------------------------------------------------------
  loadCostCenters(): void {
    this.isLoadingCostCenters = true;
    this.costCenterService.load({ size: 100 }).subscribe({
      next: (res) => {
        this.costCenters = res.content || [];
        this.isLoadingCostCenters = false;
      },
      error: () => {
        this.isLoadingCostCenters = false;
      },
    });
  }

  getEmptyCostCenter(): CostCenterRequest {
    return {
      code: 'CC-001',
      description: 'Operações Gerais',
    };
  }

  openCostCenterModal(c?: CostCenterModel): void {
    this.isEditingCostCenter = !!c;
    this.currentCostCenter = c ? { ...c } : this.getEmptyCostCenter();
    this.showCostCenterModal = true;
    this.renderer.addClass(document.body, 'scroll-lock');
  }

  closeCostCenterModal(): void {
    this.showCostCenterModal = false;
    this.renderer.removeClass(document.body, 'scroll-lock');
  }

  saveCostCenter(): void {
    if (!this.currentCostCenter.code?.trim() || !this.currentCostCenter.description?.trim()) {
      this.notification.error('Preencha código e descrição do centro de custo.');
      return;
    }
    this.costCenterService.save(this.currentCostCenter).subscribe({
      next: () => {
        this.notification.success('Centro de custo salvo com sucesso!');
        this.closeCostCenterModal();
        this.loadCostCenters();
      },
      error: (err) => this.notification.error(err, 'Erro ao salvar centro de custo.'),
    });
  }

  deleteCostCenter(c: CostCenterModel): void {
    if (!c.id) return;
    if (confirm(`Excluir centro de custo "${c.code}"?`)) {
      this.costCenterService.delete(c.id).subscribe({
        next: () => {
          this.notification.success('Centro de custo excluído!');
          this.loadCostCenters();
        },
        error: (err) => this.notification.error(err, 'Erro ao excluir centro de custo.'),
      });
    }
  }
}