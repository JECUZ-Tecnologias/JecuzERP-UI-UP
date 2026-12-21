import { AfterViewInit, Component, ElementRef, HostListener, OnInit, Renderer2, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InventoryTransactionService } from '../../core/services/inventory-transaction.service';
import { WarehouseService } from '../../core/services/warehouse.service';
import { ProductService } from '../../core/services/product.service';
import { ProductLotService } from '../../core/services/product-lot.service';
import { CostCenterService } from '../../core/services/cost-center.service';
import { CustomerCreditAccountService } from '../../core/services/customer-credit-account.service';
import { StockNotificationService } from '../../core/services/stock-notification.service';
import {
  InventoryTransactionModel,
  InventoryTransactionRequest,
} from '../../core/models/inventory-transaction.model';
import { WarehouseModel } from '../../core/models/warehouse.model';
import { ProductModel } from '../../core/models/product.model';
import { ProductLotModel } from '../../core/models/product-lot.model';
import { CostCenterModel } from '../../core/models/cost-center.model';
import { CustomerCreditAccountModel } from '../../core/models/customer-credit-account.model';

interface ExitDraftItem {
  productId: number;
  lotId?: number | null;
  quantity: number;
  unitPrice: number;
}

interface ExitHeaderDraft {
  id?: number;
  exitNumber: string;
  warehouseId: number;
  referenceType: string;
  referenceId?: number | null;
  recipientName: string;
  exitDate: string;
  createdBy: number;
}

@Component({
  selector: 'app-stock-exit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './stock-exit.html',
  styleUrls: ['./stock-exit.scss'],
})
export class StockExit implements OnInit, AfterViewInit {
  private readonly transactionService = inject(InventoryTransactionService);
  private readonly warehouseService = inject(WarehouseService);
  private readonly productService = inject(ProductService);
  private readonly lotService = inject(ProductLotService);
  private readonly costCenterService = inject(CostCenterService);
  private readonly creditService = inject(CustomerCreditAccountService);
  private readonly notification = inject(StockNotificationService);
  private readonly renderer = inject(Renderer2);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  isLoading = false;
  totalOutputs = 0;
  totalUnitsDispatched = 0;
  salesOrderOutputs = 0;
  internalAdjustOutputs = 0;

  outputs: InventoryTransactionModel[] = [];
  filteredOutputs: InventoryTransactionModel[] = [];
  warehouses: WarehouseModel[] = [];
  products: ProductModel[] = [];
  lots: ProductLotModel[] = [];
  costCenters: CostCenterModel[] = [];
  creditAccounts: CustomerCreditAccountModel[] = [];
  selectedCreditAccountId: number | null = null;

  searchTerm = '';
  referenceFilter = 'all';
  warehouseFilter: number | 'all' = 'all';

  showModal = false;
  isEditing = false;
  current: ExitHeaderDraft = this.getEmptyExit();
  currentItems: ExitDraftItem[] = [];

  ngOnInit(): void {
    this.loadLookups();
    this.loadOutputs();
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
    this.costCenterService.load({ size: 100 }).subscribe({
      next: (res) => (this.costCenters = res.content || []),
    });
    this.creditService.load({ size: 100 }).subscribe({
      next: (res) => (this.creditAccounts = res.content || []),
    });
  }

  getSelectedCreditAccount(): CustomerCreditAccountModel | undefined {
    if (!this.selectedCreditAccountId) return undefined;
    return this.creditAccounts.find((c) => c.id === this.selectedCreditAccountId);
  }

  getAvailableCredit(acc?: CustomerCreditAccountModel): number {
    if (!acc) return 0;
    return Math.max(0, (Number(acc.creditLimit) || 0) - (Number(acc.currentBalance) || 0));
  }

  loadOutputs(): void {
    this.isLoading = true;
    this.transactionService.load({ size: 100 }).subscribe({
      next: (res) => {
        const all = res.content || [];
        this.outputs = all.filter(
          (t) => t.transactionType === 'OUT' || t.quantityChange < 0
        );
        this.applyFilters();
        this.updateStats();
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
        this.notification.error('Erro ao carregar saídas de mercadoria.');
      },
    });
  }

  getEmptyExit(): ExitHeaderDraft {
    const firstWh = this.warehouses.length > 0 && this.warehouses[0].id ? this.warehouses[0].id : 1;
    return {
      exitNumber: 'SAI-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000),
      warehouseId: firstWh,
      referenceType: 'SALE',
      referenceId: 1,
      recipientName: '',
      exitDate: new Date().toISOString().split('T')[0],
      createdBy: 1,
    };
  }

  applyFilters(): void {
    let list = [...this.outputs];
    if (this.referenceFilter !== 'all') {
      list = list.filter((t) => t.referenceType === this.referenceFilter);
    }
    if (this.warehouseFilter !== 'all') {
      list = list.filter((t) => t.warehouseId === Number(this.warehouseFilter));
    }
    if (this.searchTerm?.trim()) {
      const term = this.searchTerm.toLowerCase().trim();
      list = list.filter(
        (t) =>
          String(t.id || '').includes(term) ||
          this.getProductName(t.productId).toLowerCase().includes(term) ||
          this.getWarehouseName(t.warehouseId).toLowerCase().includes(term) ||
          (t.referenceType && t.referenceType.toLowerCase().includes(term))
      );
    }
    this.filteredOutputs = list;
  }

  resetFilters(): void {
    this.searchTerm = '';
    this.referenceFilter = 'all';
    this.warehouseFilter = 'all';
    this.applyFilters();
  }

  updateStats(): void {
    this.totalOutputs = this.outputs.length;
    this.totalUnitsDispatched = this.outputs.reduce(
      (sum, o) => sum + Math.abs(Number(o.quantityChange) || 0),
      0
    );
    this.salesOrderOutputs = this.outputs.filter((o) => o.referenceType === 'SALE').length;
    this.internalAdjustOutputs = this.outputs.filter((o) => o.referenceType !== 'SALE').length;
  }

  formatCurrency(v?: number): string {
    return (v || 0).toLocaleString('pt-AO') + ' Kz';
  }

  formatDate(d?: string): string {
    if (!d) return '-';
    try {
      return new Date(d).toLocaleDateString('pt-PT');
    } catch {
      return d;
    }
  }

  getProductName(id?: number | null): string {
    if (!id) return '-';
    const p = this.products.find((x) => x.id === id);
    return p ? p.productName : `Produto #${id}`;
  }

  getWarehouseName(id?: number | null): string {
    if (!id) return '-';
    const w = this.warehouses.find((x) => x.id === id);
    return w ? w.warehouseName : `Armazém #${id}`;
  }

  getLotNumber(id?: number | null): string {
    if (!id) return 'Sem lote';
    const l = this.lots.find((x) => x.id === id);
    return l ? l.lotNumber : `Lote #${id}`;
  }

  openModal(t?: InventoryTransactionModel): void {
    this.isEditing = !!t;
    if (t) {
      this.current = {
        id: t.id,
        exitNumber: `SAI-#${t.id}`,
        warehouseId: t.warehouseId,
        referenceType: t.referenceType || 'SALE',
        referenceId: t.referenceId || 1,
        recipientName: '',
        exitDate: t.transactionDate
          ? t.transactionDate.split('T')[0]
          : new Date().toISOString().split('T')[0],
        createdBy: t.createdBy || 1,
      };
      this.currentItems = [
        {
          productId: t.productId,
          lotId: t.lotId || (this.lots.length > 0 ? this.lots[0].id : null),
          quantity: Math.abs(Number(t.quantityChange) || 1),
          unitPrice: 0,
        },
      ];
    } else {
      this.current = this.getEmptyExit();
      this.currentItems = [];
      this.addItem();
    }

    this.showModal = true;
    this.renderer.addClass(document.body, 'scroll-lock');
  }

  closeModal(): void {
    this.showModal = false;
    this.renderer.removeClass(document.body, 'scroll-lock');
  }

  addItem(): void {
    const firstProd = this.products.length > 0 && this.products[0].id ? this.products[0].id : 1;
    const firstLot = this.lots.length > 0 && this.lots[0].id ? this.lots[0].id : null;
    this.currentItems.push({
      productId: firstProd,
      lotId: firstLot,
      quantity: 1,
      unitPrice: 0,
    });
  }

  removeItem(index: number): void {
    this.currentItems.splice(index, 1);
  }

  calculateTotalQuantity(): number {
    return this.currentItems.reduce((acc, item) => acc + (Number(item.quantity) || 0), 0);
  }

  calculateTotal(): number {
    return this.currentItems.reduce(
      (acc, item) => acc + (Number(item.quantity) || 0) * (Number(item.unitPrice) || 0),
      0
    );
  }

  save(): void {
    if (this.currentItems.length === 0) {
      this.notification.error('Adicione pelo menos um produto para a saída de stock.');
      return;
    }

    // Validação de disponibilidade de crédito de cliente (Customer Credit Account) quando aplicável
    if (this.current.referenceType === 'SALE' && this.selectedCreditAccountId) {
      const creditAcc = this.getSelectedCreditAccount();
      if (creditAcc) {
        if (!creditAcc.isActive) {
          this.notification.error(
            `Operação bloqueada: Conta de crédito do cliente #${creditAcc.customerId} está inativa/bloqueada (${creditAcc.blockedReason || 'Sem motivo'}).`
          );
          return;
        }
        const available = this.getAvailableCredit(creditAcc);
        const exitTotal = this.calculateTotal();
        if (exitTotal > available) {
          this.notification.error(
            `Limite de crédito insuficiente! Saldo disponível: ${this.formatCurrency(available)} | Valor da operação: ${this.formatCurrency(exitTotal)}.`
          );
          return;
        }
      }
    }

    const isoDate =
      this.current.exitDate && !this.current.exitDate.includes('T')
        ? `${this.current.exitDate}T12:00:00.000Z`
        : this.current.exitDate || new Date().toISOString();

    this.isLoading = true;
    const firstItem = this.currentItems[0];
    const primaryPayload: InventoryTransactionRequest = {
      id: this.current.id,
      warehouseId: Number(this.current.warehouseId),
      productId: Number(firstItem.productId),
      lotId: firstItem.lotId || null,
      transactionType: 'OUT',
      referenceType: this.current.referenceType || 'SALE',
      referenceId: this.current.referenceId || 1,
      quantityChange: -Math.abs(Number(firstItem.quantity) || 1),
      balanceAfter: 0,
      transactionDate: isoDate,
      createdBy: this.current.createdBy || 1,
    };

    this.transactionService.save(primaryPayload).subscribe({
      next: () => {
        // Caso existam itens adicionais no mesmo despacho, cria transações OUT para cada um
        if (!this.isEditing && this.currentItems.length > 1) {
          this.currentItems.slice(1).forEach((extra) => {
            this.transactionService
              .save({
                warehouseId: Number(this.current.warehouseId),
                productId: Number(extra.productId),
                lotId: extra.lotId || null,
                transactionType: 'OUT',
                referenceType: this.current.referenceType || 'SALE',
                referenceId: this.current.referenceId || 1,
                quantityChange: -Math.abs(Number(extra.quantity) || 1),
                balanceAfter: 0,
                transactionDate: isoDate,
                createdBy: this.current.createdBy || 1,
              })
              .subscribe({ error: () => {} });
          });
        }

        this.notification.success(
          this.isEditing ? 'Saída atualizada com sucesso!' : 'Saída de stock registada com sucesso!'
        );
        this.closeModal();
        this.loadOutputs();
      },
      error: (err) => {
        this.isLoading = false;
        this.notification.error(err, 'Erro ao registar saída de stock.');
      },
    });
  }

  deleteOutput(t: InventoryTransactionModel): void {
    if (!t.id) return;
    if (confirm(`Deseja realmente excluir o registo de saída #${t.id}?`)) {
      this.transactionService.delete(t.id).subscribe({
        next: () => {
          this.notification.success('Saída excluída com sucesso!');
          this.loadOutputs();
        },
        error: (err) => this.notification.error(err, 'Erro ao excluir saída.'),
      });
    }
  }

  translateReferenceType(ref?: string): string {
    const map: Record<string, string> = {
      SALE: 'Saída por Venda',
      SERVICE: 'Serviço / Consumo',
      RETURN: 'Devolução',
      TRANSFER: 'Transferência',
      ADJUSTMENT: 'Ajuste de Inventário',
      PURCHASE_ORDER: 'Ordem de Compra',
    };
    return ref ? map[ref] || ref : 'Saída por Venda';
  }
}