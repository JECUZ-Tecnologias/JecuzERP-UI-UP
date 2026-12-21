import { AfterViewInit, Component, ElementRef, HostListener, OnInit, Renderer2, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StockLocationService } from '../../core/services/stock-location.service';
import { ProductService } from '../../core/services/product.service';
import { LocationBinService } from '../../core/services/location-bin.service';
import { WarehouseService } from '../../core/services/warehouse.service';
import { ProductLotService } from '../../core/services/product-lot.service';
import { StockNotificationService } from '../../core/services/stock-notification.service';
import { StockLocationModel, StockLocationRequest } from '../../core/models/stock-location.model';
import { ProductModel } from '../../core/models/product.model';
import { LocationBinModel } from '../../core/models/location-bin.model';
import { WarehouseModel } from '../../core/models/warehouse.model';
import { ProductLotModel } from '../../core/models/product-lot.model';

@Component({
  selector: 'app-stock',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './stock.html',
  styleUrls: ['./stock.scss'],
})
export class Stock implements OnInit, AfterViewInit {
  private readonly stockLocationService = inject(StockLocationService);
  private readonly productService = inject(ProductService);
  private readonly binService = inject(LocationBinService);
  private readonly warehouseService = inject(WarehouseService);
  private readonly lotService = inject(ProductLotService);
  private readonly notification = inject(StockNotificationService);
  private readonly renderer = inject(Renderer2);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  isLoading = false;

  // Stock Locations state
  stockLocations: StockLocationModel[] = [];
  products: ProductModel[] = [];
  bins: LocationBinModel[] = [];
  warehouses: WarehouseModel[] = [];
  lots: ProductLotModel[] = [];

  // Filters & Pagination
  productFilter: number | 'all' = 'all';
  binFilter: number | 'all' = 'all';
  currentPage = 0;
  pageSize = 10;
  totalPages = 0;
  totalElements = 0;

  // KPIs
  totalAllocations = 0;
  totalUnits = 0;
  distinctProducts = 0;
  lowStockPositions = 0;

  // Modal
  showModal = false;
  isEditing = false;
  currentAllocation: StockLocationRequest = this.getEmptyAllocation();

  ngOnInit(): void {
    this.loadLookups();
    this.loadStockLocations();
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

  loadLookups(): void {
    this.productService.load({ size: 100 }).subscribe({
      next: (res) => (this.products = res.content || []),
    });
    this.binService.load({ size: 100 }).subscribe({
      next: (res) => (this.bins = res.content || []),
    });
    this.warehouseService.load({ size: 100 }).subscribe({
      next: (res) => (this.warehouses = res.content || []),
    });
    this.lotService.load({ size: 100 }).subscribe({
      next: (res) => (this.lots = res.content || []),
    });
  }

  loadStockLocations(): void {
    this.isLoading = true;
    const params: Record<string, any> = {
      page: this.currentPage,
      size: this.pageSize,
    };

    if (this.productFilter !== 'all') {
      params['productId'] = this.productFilter;
    }
    if (this.binFilter !== 'all') {
      params['locationBinId'] = this.binFilter;
    }

    this.stockLocationService.load(params).subscribe({
      next: (res) => {
        this.stockLocations = res.content || [];
        this.totalPages = res.totalPages || 0;
        this.totalElements = res.totalElements || 0;
        this.updateKPIs();
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
        this.notification.error('Não foi possível carregar as posições de stock. Tente novamente mais tarde.');
      },
    });
  }

  updateKPIs(): void {
    this.totalAllocations = this.totalElements || this.stockLocations.length;
    this.totalUnits = this.stockLocations.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
    const uniqueProds = new Set(this.stockLocations.map((x) => x.productId));
    this.distinctProducts = uniqueProds.size;
    this.lowStockPositions = this.stockLocations.filter((x) => x.quantity <= 5).length;
  }

  getEmptyAllocation(): StockLocationRequest {
    return {
      productId: this.products.length > 0 ? this.products[0].id! : 1,
      locationBinId: this.bins.length > 0 ? this.bins[0].id! : 1,
      lotId: this.lots.length > 0 ? this.lots[0].id! : null,
      quantity: 1,
      lastMoved: new Date().toISOString(),
    };
  }

  openModal(item?: StockLocationModel): void {
    this.isEditing = !!item;
    this.currentAllocation = item ? { ...item } : this.getEmptyAllocation();
    this.showModal = true;
    this.renderer.addClass(document.body, 'scroll-lock');
  }

  closeModal(): void {
    this.showModal = false;
    this.renderer.removeClass(document.body, 'scroll-lock');
  }

  saveAllocation(): void {
    if (!this.currentAllocation.productId || !this.currentAllocation.locationBinId) {
      this.notification.error('Selecione o produto e o bin de localização.');
      return;
    }

    this.isLoading = true;
    this.stockLocationService.save(this.currentAllocation).subscribe({
      next: () => {
        this.notification.success(
          this.isEditing ? 'Alocação de stock atualizada!' : 'Alocação de stock cadastrada!'
        );
        this.closeModal();
        this.loadStockLocations();
      },
      error: (err) => {
        this.isLoading = false;
        this.notification.error(err, 'Não foi possível salvar a alocação de stock. Verifique os dados informados.');
      },
    });
  }

  deleteAllocation(item: StockLocationModel): void {
    if (!item.id) return;
    if (confirm(`Remover alocação de stock (#${item.id})?`)) {
      this.isLoading = true;
      this.stockLocationService.delete(item.id).subscribe({
        next: () => {
          this.notification.success('Alocação removida com sucesso!');
          this.loadStockLocations();
        },
        error: (err) => {
          this.isLoading = false;
          this.notification.error(err, 'Erro ao remover alocação de stock.');
        },
      });
    }
  }

  changePage(newPage: number): void {
    if (newPage >= 0 && newPage < this.totalPages) {
      this.currentPage = newPage;
      this.loadStockLocations();
    }
  }

  applyFilters(): void {
    this.currentPage = 0;
    this.loadStockLocations();
  }

  resetFilters(): void {
    this.productFilter = 'all';
    this.binFilter = 'all';
    this.currentPage = 0;
    this.loadStockLocations();
  }

  // Helpers de visualização
  getProductName(id?: number | null): string {
    if (!id) return '-';
    const p = this.products.find((x) => x.id === id);
    return p ? p.productName : 'Produto';
  }

  getProductSku(id?: number | null): string {
    if (!id) return '';
    const p = this.products.find((x) => x.id === id);
    return p?.sku || '';
  }

  getBinDetails(binId?: number | null): string {
    if (!binId) return '-';
    const b = this.bins.find((x) => x.id === binId);
    if (!b) return 'Localização';
    const label = b.locationName ? `${b.locationName} - ${b.binCode}` : b.binCode;
    return `${label} (${b.zoneCode}-${b.rackCode}-${b.shelfCode})`;
  }

  getLotNumber(lotId?: number | null): string {
    if (!lotId) return '-';
    const l = this.lots.find((x) => x.id === lotId);
    return l ? l.lotNumber : 'Lote Geral';
  }

  formatDate(date?: string): string {
    if (!date) return '-';
    try {
      return new Date(date).toLocaleDateString('pt-PT', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return date;
    }
  }
}