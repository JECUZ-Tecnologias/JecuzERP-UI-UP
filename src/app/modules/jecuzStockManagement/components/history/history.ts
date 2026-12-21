import { AfterViewInit, Component, ElementRef, HostListener, OnInit, Renderer2, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InventoryTransactionService } from '../../core/services/inventory-transaction.service';
import { InventoryBalanceService } from '../../core/services/inventory-balance.service';
import { WarehouseService } from '../../core/services/warehouse.service';
import { ProductService } from '../../core/services/product.service';
import { ProductLotService } from '../../core/services/product-lot.service';
import { StockNotificationService } from '../../core/services/stock-notification.service';
import {
  InventoryTransactionModel,
  InventoryTransactionRequest,
} from '../../core/models/inventory-transaction.model';
import {
  InventoryBalanceModel,
  InventoryBalanceRequest,
} from '../../core/models/inventory-balance.model';
import { WarehouseModel } from '../../core/models/warehouse.model';
import { ProductModel } from '../../core/models/product.model';
import { ProductLotModel } from '../../core/models/product-lot.model';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './history.html',
  styleUrls: ['./history.scss'],
})
export class History implements OnInit, AfterViewInit {
  private readonly transactionService = inject(InventoryTransactionService);
  private readonly balanceService = inject(InventoryBalanceService);
  private readonly warehouseService = inject(WarehouseService);
  private readonly productService = inject(ProductService);
  private readonly lotService = inject(ProductLotService);
  private readonly notification = inject(StockNotificationService);
  private readonly renderer = inject(Renderer2);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  activeTab: 'transactions' | 'balances' = 'transactions';
  isLoading = false;

  // Transações
  transactions: InventoryTransactionModel[] = [];
  filteredTransactions: InventoryTransactionModel[] = [];
  totalTransactions = 0;
  totalIn = 0;
  totalOut = 0;
  totalTransfers = 0;

  // Saldos
  balances: InventoryBalanceModel[] = [];
  filteredBalances: InventoryBalanceModel[] = [];
  totalOnHand = 0;

  // Lookups
  warehouses: WarehouseModel[] = [];
  products: ProductModel[] = [];
  lots: ProductLotModel[] = [];

  // Filtros
  searchTerm = '';
  typeFilter = 'all';
  warehouseFilter: number | 'all' = 'all';

  // Modal de Transação Manual / Ajuste
  showModal = false;
  currentTransaction: InventoryTransactionRequest = this.getEmptyTransaction();

  // Modal de Saldo de Inventário (InventoryBalance)
  showBalanceModal = false;
  isEditingBalance = false;
  currentBalance: InventoryBalanceRequest = this.getEmptyBalance();

  ngOnInit(): void {
    this.loadLookups();
    this.loadTransactions();
    this.loadBalances();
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
    this.warehouseService.load({ size: 100 }).subscribe({
      next: (res) => (this.warehouses = res.content || []),
    });
    this.productService.load({ size: 100 }).subscribe({
      next: (res) => (this.products = res.content || []),
    });
    this.lotService.load({ size: 100 }).subscribe({
      next: (res) => (this.lots = res.content || []),
    });
  }

  loadTransactions(): void {
    this.isLoading = true;
    this.transactionService.load({ size: 100 }).subscribe({
      next: (res) => {
        this.transactions = res.content || [];
        this.applyFilters();
        this.updateStats();
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
        this.notification.error('Erro ao carregar histórico de transações.');
      },
    });
  }

  loadBalances(): void {
    this.balanceService.load({ size: 100 }).subscribe({
      next: (res) => {
        this.balances = res.content || [];
        this.filteredBalances = [...this.balances];
        this.totalOnHand = this.balances.reduce((s, b) => s + (Number(b.quantityOnHand) || 0), 0);
      },
    });
  }

  applyFilters(): void {
    let list = [...this.transactions];

    if (this.typeFilter !== 'all') {
      list = list.filter((t) => t.transactionType === this.typeFilter);
    }
    if (this.warehouseFilter !== 'all') {
      list = list.filter((t) => t.warehouseId === this.warehouseFilter);
    }
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      list = list.filter((t) => {
        const prod = this.getProductName(t.productId).toLowerCase();
        return prod.includes(term) || (t.referenceType && t.referenceType.toLowerCase().includes(term));
      });
    }

    this.filteredTransactions = list;

    // Filtros de Saldos
    let bList = [...this.balances];
    if (this.warehouseFilter !== 'all') {
      bList = bList.filter((b) => b.warehouseId === this.warehouseFilter);
    }
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      bList = bList.filter((b) => this.getProductName(b.productId).toLowerCase().includes(term));
    }
    this.filteredBalances = bList;
  }

  resetFilters(): void {
    this.searchTerm = '';
    this.typeFilter = 'all';
    this.warehouseFilter = 'all';
    this.applyFilters();
  }

  updateStats(): void {
    this.totalTransactions = this.transactions.length;
    this.totalIn = this.transactions.filter((t) => t.transactionType === 'IN' || t.quantityChange > 0).length;
    this.totalOut = this.transactions.filter((t) => t.transactionType === 'OUT' || t.quantityChange < 0).length;
    this.totalTransfers = this.transactions.filter(
      (t) => t.transactionType === 'TRANSFER' || t.referenceType === 'TRANSFER'
    ).length;
  }

  getEmptyTransaction(): InventoryTransactionRequest {
    const whId = this.warehouses.length > 0 && this.warehouses[0].id ? this.warehouses[0].id : 1;
    const prodId = this.products.length > 0 && this.products[0].id ? this.products[0].id : 1;
    const lotId = this.lots.length > 0 && this.lots[0].id ? this.lots[0].id : null;
    return {
      warehouseId: whId,
      productId: prodId,
      lotId,
      transactionType: 'ADJUSTMENT',
      referenceType: 'ADJUSTMENT',
      referenceId: 1,
      quantityChange: 1,
      balanceAfter: 0,
      transactionDate: new Date().toISOString().split('T')[0],
      createdBy: 1,
    };
  }

  getEmptyBalance(): InventoryBalanceRequest {
    const whId = this.warehouses.length > 0 && this.warehouses[0].id ? this.warehouses[0].id : 1;
    const prodId = this.products.length > 0 && this.products[0].id ? this.products[0].id : 1;
    return {
      warehouseId: whId,
      productId: prodId,
      lotId: null,
      quantityOnHand: 0,
      lastUpdated: new Date().toISOString(),
    };
  }

  updateCalculatedBalanceAfter(): void {
    const existing = this.balances.find(
      (b) =>
        b.warehouseId === this.currentTransaction.warehouseId &&
        b.productId === this.currentTransaction.productId &&
        (b.lotId || null) === (this.currentTransaction.lotId || null)
    );
    const currentOnHand = existing ? Number(existing.quantityOnHand) || 0 : 0;
    this.currentTransaction.balanceAfter =
      currentOnHand + (Number(this.currentTransaction.quantityChange) || 0);
  }

  openModal(): void {
    this.currentTransaction = this.getEmptyTransaction();
    this.updateCalculatedBalanceAfter();
    this.showModal = true;
    this.renderer.addClass(document.body, 'scroll-lock');
  }

  closeModal(): void {
    this.showModal = false;
    this.renderer.removeClass(document.body, 'scroll-lock');
  }

  openBalanceModal(b?: InventoryBalanceModel): void {
    this.isEditingBalance = !!b;
    this.currentBalance = b ? { ...b } : this.getEmptyBalance();
    this.showBalanceModal = true;
    this.renderer.addClass(document.body, 'scroll-lock');
  }

  closeBalanceModal(): void {
    this.showBalanceModal = false;
    this.renderer.removeClass(document.body, 'scroll-lock');
  }

  saveBalance(): void {
    if (!this.currentBalance.warehouseId || !this.currentBalance.productId) {
      this.notification.error('Selecione armazém e produto.');
      return;
    }
    const payload: InventoryBalanceRequest = {
      ...this.currentBalance,
      lastUpdated: new Date().toISOString(),
    };
    this.isLoading = true;
    this.balanceService.save(payload).subscribe({
      next: () => {
        this.isLoading = false;
        this.notification.success('Saldo de inventário atualizado com sucesso!');
        this.closeBalanceModal();
        this.loadBalances();
      },
      error: (err) => {
        this.isLoading = false;
        this.notification.error(err, 'Erro ao atualizar saldo de inventário.');
      },
    });
  }

  saveTransaction(): void {
    if (!this.currentTransaction.warehouseId || !this.currentTransaction.productId) {
      this.notification.error('Selecione armazém e produto.');
      return;
    }

    const payload: InventoryTransactionRequest = {
      ...this.currentTransaction,
      transactionDate:
        this.currentTransaction.transactionDate &&
        !this.currentTransaction.transactionDate.includes('T')
          ? `${this.currentTransaction.transactionDate}T12:00:00.000Z`
          : this.currentTransaction.transactionDate || new Date().toISOString(),
    };

    this.isLoading = true;
    this.transactionService.save(payload).subscribe({
      next: () => {
        this.notification.success('Movimento / Ajuste registado com sucesso!');
        this.closeModal();
        this.loadTransactions();
        this.loadBalances();
      },
      error: (err) => {
        this.isLoading = false;
        this.notification.error(err, 'Erro ao registar movimento.');
      },
    });
  }

  getWarehouseName(id?: number | null): string {
    if (!id) return '-';
    const w = this.warehouses.find((x) => x.id === id);
    return w ? w.warehouseName : `Armazém #${id}`;
  }

  getProductName(id?: number | null): string {
    if (!id) return '-';
    const p = this.products.find((x) => x.id === id);
    return p ? p.productName : `Produto #${id}`;
  }

  getLotNumber(id?: number | null): string {
    if (!id) return '-';
    const l = this.lots.find((x) => x.id === id);
    return l ? l.lotNumber : `Lote #${id}`;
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

  translateTransactionType(type?: string): string {
    const map: Record<string, string> = {
      IN: 'Entrada',
      OUT: 'Saída',
      ADJUSTMENT: 'Ajuste de Inventário',
      TRANSFER: 'Transferência',
    };
    return type ? map[type] || type : '-';
  }

  translateReferenceType(ref?: string): string {
    const map: Record<string, string> = {
      PURCHASE_ORDER: 'Ordem de Compra',
      SALE: 'Venda',
      SERVICE: 'Serviço',
      RETURN: 'Devolução',
      TRANSFER: 'Transferência',
      ADJUSTMENT: 'Ajuste de Inventário',
    };
    return ref ? map[ref] || ref : '-';
  }
}