import { AfterViewInit, Component, ElementRef, HostListener, OnInit, Renderer2, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GoodsReceiptService } from '../../core/services/goods-receipt.service';
import { GoodsReceiptItemService } from '../../core/services/goods-receipt-item.service';
import { PurchaseOrderService } from '../../core/services/purchase-order.service';
import { PurchaseOrderItemService } from '../../core/services/purchase-order-item.service';
import { SupplierService } from '../../core/services/supplier.service';
import { ProductService } from '../../core/services/product.service';
import { ProductLotService } from '../../core/services/product-lot.service';
import { StockNotificationService } from '../../core/services/stock-notification.service';
import { GoodsReceiptModel, GoodsReceiptRequest } from '../../core/models/goods-receipt.model';
import { PurchaseOrderModel } from '../../core/models/purchase-order.model';
import { PurchaseOrderItemModel } from '../../core/models/purchase-order-item.model';
import { SupplierModel } from '../../core/models/supplier.model';
import { ProductModel } from '../../core/models/product.model';
import { ProductLotModel } from '../../core/models/product-lot.model';

interface ReceiptDraftItem {
  productId: number;
  lotId?: number | null;
  quantityReceived: number;
  unitCost: number;
}

@Component({
  selector: 'app-stock-entry',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './stock-entry.html',
  styleUrls: ['./stock-entry.scss'],
})
export class StockEntry implements OnInit, AfterViewInit {
  private readonly receiptService = inject(GoodsReceiptService);
  private readonly receiptItemService = inject(GoodsReceiptItemService);
  private readonly orderService = inject(PurchaseOrderService);
  private readonly orderItemService = inject(PurchaseOrderItemService);
  private readonly supplierService = inject(SupplierService);
  private readonly productService = inject(ProductService);
  private readonly lotService = inject(ProductLotService);
  private readonly notification = inject(StockNotificationService);
  private readonly renderer = inject(Renderer2);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  isLoading = false;
  totalEntries = 0;
  linkedPoEntries = 0;
  directEntries = 0;

  receipts: GoodsReceiptModel[] = [];
  filteredReceipts: GoodsReceiptModel[] = [];
  purchaseOrders: PurchaseOrderModel[] = [];
  purchaseOrderItems: PurchaseOrderItemModel[] = [];
  suppliers: SupplierModel[] = [];
  products: ProductModel[] = [];
  lots: ProductLotModel[] = [];

  searchTerm = '';
  typeFilter = 'all';
  showModal = false;
  isEditing = false;
  current: GoodsReceiptRequest = this.getEmptyReceipt();
  currentItems: ReceiptDraftItem[] = [];

  ngOnInit(): void {
    this.loadLookups();
    this.loadReceipts();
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
    this.supplierService.load({ size: 100 }).subscribe({
      next: (res) => (this.suppliers = res.content || []),
    });
    this.productService.load({ size: 100 }).subscribe({
      next: (res) => (this.products = res.content || []),
    });
    this.lotService.load({ size: 100 }).subscribe({
      next: (res) => (this.lots = res.content || []),
    });
    this.orderService.load({ size: 100 }).subscribe({
      next: (res) => (this.purchaseOrders = res.content || []),
    });
    this.orderItemService.load({ size: 100 }).subscribe({
      next: (res) => (this.purchaseOrderItems = res.content || []),
    });
  }

  onPurchaseOrderSelect(): void {
    if (!this.current.purchaseOrderId) return;
    const poItems = this.purchaseOrderItems.filter(
      (i) => i.purchaseOrderId === this.current.purchaseOrderId
    );
    if (poItems.length > 0) {
      this.currentItems = poItems.map((i) => ({
        productId: i.productId,
        lotId: null,
        quantityReceived: i.quantity,
        unitCost: i.unitCost,
      }));
    }
  }

  loadReceipts(): void {
    this.isLoading = true;
    this.receiptService.load({ size: 100 }).subscribe({
      next: (res) => {
        this.receipts = res.content || [];
        this.applyFilters();
        this.updateStats();
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
        this.notification.error('Erro ao carregar entradas de mercadoria.');
      },
    });
  }

  getEmptyReceipt(): GoodsReceiptRequest {
    return {
      receiptNumber: 'REC-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000),
      receiptDate: new Date().toISOString().split('T')[0],
      documentNumber: '',
      purchaseOrderId: null,
      receivedBy: 1,
    };
  }

  applyFilters(): void {
    let list = [...this.receipts];
    if (this.typeFilter === 'po') {
      list = list.filter((r) => !!r.purchaseOrderId);
    } else if (this.typeFilter === 'direct') {
      list = list.filter((r) => !r.purchaseOrderId);
    }
    if (this.searchTerm?.trim()) {
      const term = this.searchTerm.toLowerCase().trim();
      list = list.filter(
        (r) =>
          (r.receiptNumber && r.receiptNumber.toLowerCase().includes(term)) ||
          (r.documentNumber && r.documentNumber.toLowerCase().includes(term))
      );
    }
    this.filteredReceipts = list;
  }

  resetFilters(): void {
    this.searchTerm = '';
    this.typeFilter = 'all';
    this.applyFilters();
  }

  updateStats(): void {
    this.totalEntries = this.receipts.length;
    this.linkedPoEntries = this.receipts.filter((r) => !!r.purchaseOrderId).length;
    this.directEntries = this.receipts.filter((r) => !r.purchaseOrderId).length;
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

  openModal(r?: GoodsReceiptModel): void {
    this.isEditing = !!r;
    if (r) {
      this.current = {
        ...r,
        receiptDate: r.receiptDate ? r.receiptDate.split('T')[0] : new Date().toISOString().split('T')[0],
      };
    } else {
      this.current = this.getEmptyReceipt();
    }
    this.currentItems = [];

    if (r && r.id) {
      this.receiptItemService.load({ size: 100 }).subscribe({
        next: (res) => {
          const items = (res.content || []).filter((x) => x.receiptId === r.id);
          if (items.length > 0) {
            this.currentItems = items.map((i) => ({
              productId: i.productId,
              lotId: i.lotId,
              quantityReceived: i.quantityReceived,
              unitCost: i.unitCost,
            }));
          } else {
            this.addItem();
          }
        },
        error: () => this.addItem(),
      });
    } else {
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
    this.currentItems.push({
      productId: firstProd,
      lotId: null,
      quantityReceived: 1,
      unitCost: 0,
    });
  }

  removeItem(index: number): void {
    this.currentItems.splice(index, 1);
  }

  calculateTotalQuantity(): number {
    return this.currentItems.reduce((acc, item) => acc + (Number(item.quantityReceived) || 0), 0);
  }

  calculateTotal(): number {
    return this.currentItems.reduce(
      (acc, item) => acc + (Number(item.quantityReceived) || 0) * (Number(item.unitCost) || 0),
      0
    );
  }

  save(): void {
    if (!this.current.receiptNumber?.trim()) {
      this.notification.error('Informe o número do recebimento/entrada.');
      return;
    }

    const payload: GoodsReceiptRequest = {
      ...this.current,
      receiptDate:
        this.current.receiptDate && !this.current.receiptDate.includes('T')
          ? `${this.current.receiptDate}T12:00:00.000Z`
          : this.current.receiptDate || new Date().toISOString(),
    };

    this.isLoading = true;
    this.receiptService.save(payload).subscribe({
      next: (savedReceipt) => {
        const receiptId = savedReceipt.id || this.current.id;
        if (receiptId && this.currentItems.length > 0) {
          this.currentItems.forEach((item) => {
            this.receiptItemService
              .save({
                receiptId: Number(receiptId),
                productId: item.productId,
                lotId: item.lotId,
                quantityReceived: item.quantityReceived,
                unitCost: item.unitCost,
              })
              .subscribe({ error: () => {} });
          });
        }

        this.notification.success(
          this.isEditing ? 'Entrada atualizada com sucesso!' : 'Entrada registada com sucesso!'
        );
        this.closeModal();
        this.loadReceipts();
      },
      error: (err) => {
        this.isLoading = false;
        this.notification.error(err, 'Erro ao registar entrada de mercadoria.');
      },
    });
  }

  deleteReceipt(r: GoodsReceiptModel): void {
    if (!r.id) return;
    if (confirm(`Excluir entrada ${r.receiptNumber}?`)) {
      this.receiptService.delete(r.id).subscribe({
        next: () => {
          this.notification.success('Entrada excluída com sucesso!');
          this.loadReceipts();
        },
        error: (err) => this.notification.error(err, 'Erro ao excluir entrada.'),
      });
    }
  }

  getProductName(id?: number | null): string {
    if (!id) return '-';
    const p = this.products.find((x) => x.id === id);
    return p ? p.productName : `Produto #${id}`;
  }
}