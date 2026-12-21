import { AfterViewInit, Component, ElementRef, HostListener, OnInit, Renderer2, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StockTransferService } from '../../core/services/stock-transfer.service';
import { ProductLotService } from '../../core/services/product-lot.service';
import { ProductService } from '../../core/services/product.service';
import { WarehouseService } from '../../core/services/warehouse.service';
import { StockNotificationService } from '../../core/services/stock-notification.service';
import { StockTransferModel, StockTransferRequest } from '../../core/models/stock-transfer.model';
import { ProductLotModel } from '../../core/models/product-lot.model';
import { ProductModel } from '../../core/models/product.model';
import { WarehouseModel } from '../../core/models/warehouse.model';

@Component({
  selector: 'app-transfer',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './transfer.html',
  styleUrls: ['./transfer.scss'],
})
export class Transfer implements OnInit, AfterViewInit {
  private readonly transferService = inject(StockTransferService);
  private readonly lotService = inject(ProductLotService);
  private readonly productService = inject(ProductService);
  private readonly warehouseService = inject(WarehouseService);
  private readonly notification = inject(StockNotificationService);
  private readonly renderer = inject(Renderer2);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  isLoading = false;
  totalTransfers = 0;
  totalQuantity = 0;
  pendingTransfers = 0;
  completedTransfers = 0;

  transfers: StockTransferModel[] = [];
  filteredTransfers: StockTransferModel[] = [];
  lots: ProductLotModel[] = [];
  products: ProductModel[] = [];
  warehouses: WarehouseModel[] = [];

  statusFilter = 'all';
  searchTerm = '';
  showModal = false;
  isEditing = false;
  current: StockTransferRequest = this.getEmpty();

  ngOnInit(): void {
    this.loadLookups();
    this.loadTransfers();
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
    this.lotService.load({ size: 100 }).subscribe({
      next: (res) => (this.lots = res.content || []),
      error: () => {},
    });
    this.productService.load({ size: 100 }).subscribe({
      next: (res) => (this.products = res.content || []),
      error: () => {},
    });
    this.warehouseService.load({ size: 100 }).subscribe({
      next: (res) => (this.warehouses = res.content || []),
      error: () => {},
    });
  }

  loadTransfers(): void {
    this.isLoading = true;
    this.transferService.load({ size: 100 }).subscribe({
      next: (res) => {
        this.transfers = res.content || [];
        this.applyFilters();
        this.updateStats();
        this.isLoading = false;
      },
      error: (err) => {
        this.isLoading = false;
        this.notification.error(err, 'Erro ao carregar transferências.');
      },
    });
  }

  getEmpty(): StockTransferRequest {
    const firstLot = this.lots.length > 0 ? this.lots[0] : undefined;
    const lotId = firstLot?.id ? firstLot.id : 1;
    const productId =
      firstLot?.productId ||
      (this.products.length > 0 && this.products[0].id ? this.products[0].id : 1);
    const fromWarehouseId =
      this.warehouses.length > 0 && this.warehouses[0].id ? this.warehouses[0].id : 1;
    const toWarehouseId =
      this.warehouses.length > 1 && this.warehouses[1].id
        ? this.warehouses[1].id
        : fromWarehouseId;

    return {
      fromWarehouseId,
      toWarehouseId,
      productId,
      lotId,
      quantity: 1,
      transferDate: new Date().toISOString().split('T')[0],
      status: 'PENDING',
    };
  }

  onProductChange(): void {
    if (!this.current.productId) return;
    const matchingLots = this.lots.filter((l) => l.productId === this.current.productId);
    if (matchingLots.length > 0 && matchingLots[0].id) {
      this.current.lotId = matchingLots[0].id;
    }
  }

  onLotChange(): void {
    if (!this.current.lotId) return;
    const lot = this.getLot(this.current.lotId);
    if (lot?.productId) {
      this.current.productId = lot.productId;
    }
  }

  resetFilters(): void {
    this.searchTerm = '';
    this.statusFilter = 'all';
    this.applyFilters();
  }

  applyFilters(): void {
    let list = [...this.transfers];
    if (this.statusFilter !== 'all') {
      list = list.filter((t) => t.status === this.statusFilter);
    }
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      list = list.filter((t) => {
        const lot = this.getLot(t.lotId);
        const prodName = this.getProductName(t).toLowerCase();
        const fromWh = this.getWarehouseName(t.fromWarehouseId).toLowerCase();
        const toWh = this.getWarehouseName(t.toWarehouseId).toLowerCase();
        return (
          String(t.id).includes(term) ||
          prodName.includes(term) ||
          fromWh.includes(term) ||
          toWh.includes(term) ||
          (lot?.lotNumber && lot.lotNumber.toLowerCase().includes(term))
        );
      });
    }
    this.filteredTransfers = list;
  }

  updateStats(): void {
    this.totalTransfers = this.transfers.length;
    this.totalQuantity = this.transfers.reduce((s, t) => s + (Number(t.quantity) || 0), 0);
    this.pendingTransfers = this.transfers.filter(
      (t) => t.status === 'PENDING' || t.status === 'IN_TRANSIT'
    ).length;
    this.completedTransfers = this.transfers.filter((t) => t.status === 'COMPLETED').length;
  }

  getLot(lotId?: number | null): ProductLotModel | undefined {
    if (!lotId) return undefined;
    return this.lots.find((l) => l.id === lotId);
  }

  getWarehouseName(id?: number | null): string {
    if (!id) return '-';
    const w = this.warehouses.find((x) => x.id === id);
    return w ? w.warehouseName : `Armazém #${id}`;
  }

  getProductName(t: StockTransferModel): string {
    const lot = this.getLot(t.lotId);
    const prodId = t.productId || lot?.productId;
    const prod = prodId ? this.products.find((p) => p.id === prodId) : undefined;
    if (prod && lot) {
      return `${prod.productName} (Lote: ${lot.lotNumber})`;
    }
    if (prod) {
      return `${prod.productName} (Lote #${t.lotId || '-'})`;
    }
    if (lot) {
      return `Lote ${lot.lotNumber}`;
    }
    return `Produto #${prodId || '-'} / Lote #${t.lotId || '-'}`;
  }

  openModal(t?: StockTransferModel): void {
    this.isEditing = !!t;
    if (t) {
      const defaults = this.getEmpty();
      this.current = {
        ...t,
        fromWarehouseId: t.fromWarehouseId || defaults.fromWarehouseId,
        toWarehouseId: t.toWarehouseId || defaults.toWarehouseId,
        productId: t.productId || this.getLot(t.lotId)?.productId || defaults.productId,
        transferDate: t.transferDate
          ? t.transferDate.split('T')[0]
          : new Date().toISOString().split('T')[0],
      };
    } else {
      this.current = this.getEmpty();
    }
    this.showModal = true;
    this.renderer.addClass(document.body, 'scroll-lock');
  }

  closeModal(): void {
    this.showModal = false;
    this.renderer.removeClass(document.body, 'scroll-lock');
  }

  save(): void {
    if (
      !this.current.fromWarehouseId ||
      !this.current.toWarehouseId ||
      !this.current.productId ||
      !this.current.lotId ||
      !this.current.quantity ||
      this.current.quantity <= 0
    ) {
      this.notification.error(
        'Informe os armazéns de origem/destino, o produto, o lote e uma quantidade válida.'
      );
      return;
    }

    const payload: StockTransferRequest = {
      ...this.current,
      fromWarehouseId: Number(this.current.fromWarehouseId),
      toWarehouseId: Number(this.current.toWarehouseId),
      productId: Number(this.current.productId),
      lotId: Number(this.current.lotId),
      quantity: Number(this.current.quantity),
      transferDate:
        this.current.transferDate && !this.current.transferDate.includes('T')
          ? `${this.current.transferDate}T12:00:00.000Z`
          : this.current.transferDate || new Date().toISOString(),
    };

    this.isLoading = true;
    this.transferService.save(payload).subscribe({
      next: () => {
        this.notification.success(
          this.isEditing ? 'Transferência atualizada!' : 'Transferência registada com sucesso!'
        );
        this.closeModal();
        this.loadTransfers();
      },
      error: (err) => {
        this.isLoading = false;
        this.notification.error(err, 'Erro ao salvar transferência.');
      },
    });
  }

  updateStatus(t: StockTransferModel, status: string): void {
    if (!t.id) return;
    this.transferService.save({ ...t, status }).subscribe({
      next: () => {
        this.notification.success(`Status atualizado para ${status}!`);
        this.loadTransfers();
      },
      error: (err) => this.notification.error(err, 'Erro ao atualizar status.'),
    });
  }

  deleteTransfer(t: StockTransferModel): void {
    if (!t.id) return;
    if (confirm(`Excluir transferência #${t.id}?`)) {
      this.transferService.delete(t.id).subscribe({
        next: () => {
          this.notification.success('Transferência excluída!');
          this.loadTransfers();
        },
        error: (err) => this.notification.error(err, 'Erro ao excluir transferência.'),
      });
    }
  }

  formatDate(d?: string): string {
    if (!d) return '-';
    try {
      return new Date(d).toLocaleDateString('pt-PT', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return d;
    }
  }

  translateStatus(status?: string): string {
    const map: Record<string, string> = {
      PENDING: 'Pendente',
      IN_TRANSIT: 'Em Trânsito',
      COMPLETED: 'Concluída',
      CANCELLED: 'Cancelada',
    };
    return status ? map[status] || status : 'Pendente';
  }
}