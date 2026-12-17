import { AfterViewInit, Component, ElementRef, HostListener, OnInit, Renderer2, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { WarehouseService } from '../../core/services/warehouse.service';
import { LocationBinService } from '../../core/services/location-bin.service';
import { BranchService } from '../../core/services/branch.service';
import { StockNotificationService } from '../../core/services/stock-notification.service';
import { WarehouseModel, WarehouseRequest } from '../../core/models/warehouse.model';
import { LocationBinModel, LocationBinRequest } from '../../core/models/location-bin.model';
import { BranchModel } from '../../core/models/branch.model';

@Component({
  selector: 'app-warehouses',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './warehouses.html',
  styleUrls: ['./warehouses.scss'],
})
export class Warehouses implements OnInit, AfterViewInit {
  private readonly warehouseService = inject(WarehouseService);
  private readonly binService = inject(LocationBinService);
  private readonly branchService = inject(BranchService);
  private readonly notification = inject(StockNotificationService);
  private readonly renderer = inject(Renderer2);
  private readonly router = inject(Router);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  // Tabs
  activeTab: 'warehouses' | 'bins' = 'warehouses';

  // Loading
  isLoading = false;

  // Warehouses state
  warehouses: WarehouseModel[] = [];
  branches: BranchModel[] = [];
  searchTerm = '';
  statusFilter = 'all';
  currentPage = 0;
  pageSize = 10;
  totalPages = 0;
  totalElements = 0;

  // KPIs
  totalWarehouses = 0;
  activeWarehouses = 0;
  inactiveWarehouses = 0;

  // Warehouse Modal
  showWarehouseModal = false;
  isEditingWarehouse = false;
  currentWarehouse: WarehouseRequest = this.getEmptyWarehouse();

  // Bins state
  bins: LocationBinModel[] = [];
  binSearchTerm = '';
  binWarehouseFilter: number | 'all' = 'all';
  binCurrentPage = 0;
  binPageSize = 10;
  binTotalPages = 0;
  binTotalElements = 0;

  // Bin KPIs
  totalBins = 0;
  activeBins = 0;

  // Bin Modal
  showBinModal = false;
  isEditingBin = false;
  currentBin: LocationBinRequest = this.getEmptyBin();

  ngOnInit(): void {
    const url = (this.router.url || '').split('?')[0].split('#')[0];
    if (url.endsWith('/location-bins')) {
      this.activeTab = 'bins';
    }
    this.loadBranches();
    this.loadWarehouses();
    this.loadBins();
  }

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

  // ---------------------------------------------------------------------------
  // Branches
  // ---------------------------------------------------------------------------
  loadBranches(): void {
    this.branchService.load({ size: 100 }).subscribe({
      next: (res) => {
        this.branches = res.content || [];
      },
      error: () => {
        // Fallback or offline
      },
    });
  }

  getBranchName(branchId?: number | null): string {
    if (!branchId) return '-';
    const b = this.branches.find((x) => x.id === branchId);
    return b ? b.branchName : 'Filial Principal';
  }

  // ---------------------------------------------------------------------------
  // Warehouses CRUD
  // ---------------------------------------------------------------------------
  loadWarehouses(): void {
    this.isLoading = true;
    const params: Record<string, any> = {
      page: this.currentPage,
      size: this.pageSize,
    };

    if (this.searchTerm) {
      params['warehouseName'] = this.searchTerm;
    }
    if (this.statusFilter !== 'all') {
      params['isActive'] = this.statusFilter === 'active';
    }

    this.warehouseService.load(params).subscribe({
      next: (res) => {
        this.warehouses = res.content || [];
        this.totalPages = res.totalPages || 0;
        this.totalElements = res.totalElements || 0;
        this.updateWarehouseKPIs();
        this.isLoading = false;
      },
      error: (err) => {
        this.isLoading = false;
        this.notification.error('Não foi possível carregar os armazéns. Tente novamente mais tarde.');
      },
    });
  }

  updateWarehouseKPIs(): void {
    this.totalWarehouses = this.totalElements || this.warehouses.length;
    this.activeWarehouses = this.warehouses.filter((w) => w.isActive).length;
    this.inactiveWarehouses = this.warehouses.filter((w) => !w.isActive).length;
  }

  getEmptyWarehouse(): WarehouseRequest {
    return {
      warehouseName: '',
      branchId: this.branches.length > 0 ? this.branches[0].id! : 1,
      isActive: true,
    };
  }

  openWarehouseModal(w?: WarehouseModel): void {
    this.isEditingWarehouse = !!w;
    this.currentWarehouse = w ? { ...w } : this.getEmptyWarehouse();
    this.showWarehouseModal = true;
    this.renderer.addClass(document.body, 'scroll-lock');
  }

  closeWarehouseModal(): void {
    this.showWarehouseModal = false;
    this.renderer.removeClass(document.body, 'scroll-lock');
  }

  saveWarehouse(): void {
    if (!this.currentWarehouse.warehouseName?.trim()) {
      this.notification.error('Por favor, informe o nome do armazém.');
      return;
    }

    this.isLoading = true;
    this.warehouseService.save(this.currentWarehouse).subscribe({
      next: () => {
        this.notification.success(
          this.isEditingWarehouse ? 'Armazém atualizado com sucesso!' : 'Armazém criado com sucesso!'
        );
        this.closeWarehouseModal();
        this.loadWarehouses();
      },
      error: (err) => {
        this.isLoading = false;
        this.notification.error(err, 'Não foi possível salvar o armazém. Verifique os dados informados.');
      },
    });
  }

  deleteWarehouse(w: WarehouseModel): void {
    if (!w.id) return;
    if (confirm(`Deseja realmente excluir o armazém "${w.warehouseName}"?`)) {
      this.isLoading = true;
      this.warehouseService.delete(w.id).subscribe({
        next: () => {
          this.notification.success('Armazém excluído com sucesso!');
          this.loadWarehouses();
        },
        error: (err) => {
          this.isLoading = false;
          this.notification.error(err, 'Erro ao excluir armazém.');
        },
      });
    }
  }

  changePage(newPage: number): void {
    if (newPage >= 0 && newPage < this.totalPages) {
      this.currentPage = newPage;
      this.loadWarehouses();
    }
  }

  applyWarehouseFilters(): void {
    this.currentPage = 0;
    this.loadWarehouses();
  }

  resetWarehouseFilters(): void {
    this.searchTerm = '';
    this.statusFilter = 'all';
    this.currentPage = 0;
    this.loadWarehouses();
  }

  // ---------------------------------------------------------------------------
  // Location Bins CRUD
  // ---------------------------------------------------------------------------
  loadBins(): void {
    const params: Record<string, any> = {
      page: this.binCurrentPage,
      size: this.binPageSize,
    };

    if (this.binWarehouseFilter !== 'all') {
      params['warehouseId'] = this.binWarehouseFilter;
    }
    if (this.binSearchTerm) {
      params['binCode'] = this.binSearchTerm;
    }

    this.binService.load(params).subscribe({
      next: (res) => {
        this.bins = res.content || [];
        this.binTotalPages = res.totalPages || 0;
        this.binTotalElements = res.totalElements || 0;
        this.totalBins = this.binTotalElements || this.bins.length;
        this.activeBins = this.bins.filter((b) => b.isActive).length;
      },
      error: () => {
        // silent or fallback
      },
    });
  }

  getEmptyBin(): LocationBinRequest {
    return {
      warehouseId: this.warehouses.length > 0 ? this.warehouses[0].id! : 1,
      locationName: '',
      zoneCode: 'A',
      rackCode: 'R1',
      shelfCode: 'S1',
      binCode: 'B01',
      barcode: '',
      isActive: true,
    };
  }

  openBinModal(b?: LocationBinModel): void {
    this.isEditingBin = !!b;
    this.currentBin = b ? { ...b } : this.getEmptyBin();
    this.showBinModal = true;
    this.renderer.addClass(document.body, 'scroll-lock');
  }

  closeBinModal(): void {
    this.showBinModal = false;
    this.renderer.removeClass(document.body, 'scroll-lock');
  }

  saveBin(): void {
    if (!this.currentBin.locationName?.trim()) {
      this.notification.error('Por favor, informe o nome da localização.');
      return;
    }
    if (!this.currentBin.binCode?.trim()) {
      this.notification.error('Por favor, informe o código do Bin/Posição.');
      return;
    }

    this.binService.save(this.currentBin).subscribe({
      next: () => {
        this.notification.success(
          this.isEditingBin ? 'Posição/Bin atualizada com sucesso!' : 'Posição/Bin criada com sucesso!'
        );
        this.closeBinModal();
        this.loadBins();
      },
      error: (err) => {
        this.notification.error(err, 'Não foi possível salvar a posição/localização. Verifique os dados informados.');
      },
    });
  }

  deleteBin(b: LocationBinModel): void {
    if (!b.id) return;
    if (confirm(`Deseja realmente excluir a posição "${b.binCode}"?`)) {
      this.binService.delete(b.id).subscribe({
        next: () => {
          this.notification.success('Posição excluída com sucesso!');
          this.loadBins();
        },
        error: (err) => {
          this.notification.error(err, 'Erro ao excluir posição.');
        },
      });
    }
  }

  changeBinPage(newPage: number): void {
    if (newPage >= 0 && newPage < this.binTotalPages) {
      this.binCurrentPage = newPage;
      this.loadBins();
    }
  }

  getWarehouseName(whId?: number | null): string {
    if (!whId) return '-';
    const wh = this.warehouses.find((x) => x.id === whId);
    return wh ? wh.warehouseName : 'Armazém Principal';
  }
}