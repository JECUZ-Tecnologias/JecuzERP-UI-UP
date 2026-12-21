import { AfterViewInit, Component, ElementRef, HostListener, OnInit, Renderer2, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PurchaseRequisitionService } from '../../core/services/purchase-requisition.service';
import { PurchaseRequisitionItemService } from '../../core/services/purchase-requisition-item.service';
import { PurchaseOrderService } from '../../core/services/purchase-order.service';
import { PurchaseOrderItemService } from '../../core/services/purchase-order-item.service';
import { SupplierQuotationService } from '../../core/services/supplier-quotation.service';
import { SupplierQuotationItemService } from '../../core/services/supplier-quotation-item.service';
import { SupplierInvoiceService } from '../../core/services/supplier-invoice.service';
import { PaymentScheduleService } from '../../core/services/payment-schedule.service';
import { GoodsReceiptService } from '../../core/services/goods-receipt.service';
import { GoodsReceiptItemService } from '../../core/services/goods-receipt-item.service';
import { SupplierService } from '../../core/services/supplier.service';
import { ProductService } from '../../core/services/product.service';
import { WarehouseService } from '../../core/services/warehouse.service';
import { StockNotificationService } from '../../core/services/stock-notification.service';

import {
  PurchaseRequisitionModel,
  PurchaseRequisitionRequest,
} from '../../core/models/purchase-requisition.model';
import {
  PurchaseRequisitionItemModel,
  PurchaseRequisitionItemRequest,
} from '../../core/models/purchase-requisition-item.model';
import {
  PurchaseOrderModel,
  PurchaseOrderRequest,
} from '../../core/models/purchase-order.model';
import {
  PurchaseOrderItemModel,
  PurchaseOrderItemRequest,
} from '../../core/models/purchase-order-item.model';
import {
  SupplierQuotationModel,
  SupplierQuotationRequest,
} from '../../core/models/supplier-quotation.model';
import {
  SupplierQuotationItemModel,
  SupplierQuotationItemRequest,
} from '../../core/models/supplier-quotation-item.model';
import {
  SupplierInvoiceModel,
  SupplierInvoiceRequest,
} from '../../core/models/supplier-invoice.model';
import {
  PaymentScheduleModel,
  PaymentScheduleRequest,
} from '../../core/models/payment-schedule.model';
import { GoodsReceiptModel } from '../../core/models/goods-receipt.model';
import { GoodsReceiptItemModel } from '../../core/models/goods-receipt-item.model';
import { SupplierModel } from '../../core/models/supplier.model';
import { ProductModel } from '../../core/models/product.model';
import { WarehouseModel } from '../../core/models/warehouse.model';

@Component({
  selector: 'app-purchases',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './purchases.html',
  styleUrls: ['./purchases.scss'],
})
export class Purchases implements OnInit, AfterViewInit {
  private readonly requisitionService = inject(PurchaseRequisitionService);
  private readonly reqItemService = inject(PurchaseRequisitionItemService);
  private readonly orderService = inject(PurchaseOrderService);
  private readonly orderItemService = inject(PurchaseOrderItemService);
  private readonly quotationService = inject(SupplierQuotationService);
  private readonly quotItemService = inject(SupplierQuotationItemService);
  private readonly invoiceService = inject(SupplierInvoiceService);
  private readonly scheduleService = inject(PaymentScheduleService);
  private readonly receiptService = inject(GoodsReceiptService);
  private readonly receiptItemService = inject(GoodsReceiptItemService);
  private readonly supplierService = inject(SupplierService);
  private readonly productService = inject(ProductService);
  private readonly warehouseService = inject(WarehouseService);
  private readonly notification = inject(StockNotificationService);
  private readonly renderer = inject(Renderer2);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly router = inject(Router);

  activeTab: 'requisitions' | 'quotations' | 'orders' | 'invoices' | 'schedules' = 'orders';
  isLoading = false;

  // Lookups & Cross-Entities (Goods Receipt para 3-Way Match e Recepções Parciais)
  suppliers: SupplierModel[] = [];
  products: ProductModel[] = [];
  warehouses: WarehouseModel[] = [];
  receipts: GoodsReceiptModel[] = [];
  receiptItems: GoodsReceiptItemModel[] = [];

  // 1. Requisições + Itens
  requisitions: PurchaseRequisitionModel[] = [];
  requisitionItems: PurchaseRequisitionItemModel[] = [];
  showReqModal = false;
  isEditingReq = false;
  currentReq: PurchaseRequisitionRequest = this.getEmptyReq();
  currentReqItems: PurchaseRequisitionItemRequest[] = [];

  // 2. Cotações + Itens
  quotations: SupplierQuotationModel[] = [];
  quotationItems: SupplierQuotationItemModel[] = [];
  showQuotModal = false;
  isEditingQuot = false;
  currentQuot: SupplierQuotationRequest = this.getEmptyQuot();
  currentQuotItems: SupplierQuotationItemRequest[] = [];

  // 3. Ordens de Compra + Itens
  orders: PurchaseOrderModel[] = [];
  orderItems: PurchaseOrderItemModel[] = [];
  showOrderModal = false;
  isEditingOrder = false;
  currentOrder: PurchaseOrderRequest = this.getEmptyOrder();
  currentOrderItems: PurchaseOrderItemRequest[] = [];

  // 4. Faturas de Fornecedores
  invoices: SupplierInvoiceModel[] = [];
  showInvoiceModal = false;
  isEditingInvoice = false;
  currentInvoice: SupplierInvoiceRequest = this.getEmptyInvoice();

  // 5. Cronograma de Pagamentos
  schedules: PaymentScheduleModel[] = [];
  showScheduleModal = false;
  isEditingSchedule = false;
  currentSchedule: PaymentScheduleRequest = this.getEmptySchedule();

  // Filtros Globais da Tela
  searchTerm = '';
  statusFilter = 'all';

  ngOnInit(): void {
    this.syncTabWithRoute();
    this.loadLookups();
    this.loadAllData();
  }

  syncTabWithRoute(): void {
    const url = (this.router.url || '').split('?')[0].split('#')[0];
    if (url.endsWith('/purchase-requisitions')) {
      this.activeTab = 'requisitions';
    } else if (url.endsWith('/supplier-quotations')) {
      this.activeTab = 'quotations';
    } else if (url.endsWith('/purchase-orders')) {
      this.activeTab = 'orders';
    } else if (url.endsWith('/supplier-invoices')) {
      this.activeTab = 'invoices';
    } else if (url.endsWith('/payment-schedules')) {
      this.activeTab = 'schedules';
    } else {
      this.activeTab = 'orders';
    }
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
    this.warehouseService.load({ size: 100 }).subscribe({
      next: (res) => (this.warehouses = res.content || []),
    });
    this.receiptService.load({ size: 100 }).subscribe({
      next: (res) => (this.receipts = res.content || []),
    });
    this.receiptItemService.load({ size: 100 }).subscribe({
      next: (res) => (this.receiptItems = res.content || []),
    });
  }

  loadAllData(): void {
    this.loadRequisitions();
    this.loadRequisitionItems();
    this.loadQuotations();
    this.loadQuotationItems();
    this.loadOrders();
    this.loadOrderItems();
    this.loadInvoices();
    this.loadSchedules();
  }

  // ---------------------------------------------------------------------------
  // 1. REQUISIÇÕES E ITENS DE REQUISIÇÃO (purchase-requisition / item)
  // ---------------------------------------------------------------------------
  loadRequisitions(): void {
    this.requisitionService.load({ size: 100 }).subscribe({
      next: (res) => (this.requisitions = res.content || []),
    });
  }

  loadRequisitionItems(): void {
    this.reqItemService.load({ size: 100 }).subscribe({
      next: (res) => (this.requisitionItems = res.content || []),
    });
  }

  getEmptyReq(): PurchaseRequisitionRequest {
    const wId = this.warehouses.length > 0 && this.warehouses[0].id ? this.warehouses[0].id : 1;
    return {
      warehouseId: wId,
      requisitionNumber: 'REQ-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000),
      requisitionDate: new Date().toISOString().split('T')[0],
      requestedBy: 1,
      priority: 'MEDIUM',
      status: 'PENDING',
      approvedBy: null,
      approvedAt: null,
      notes: '',
    };
  }

  openReqModal(r?: PurchaseRequisitionModel): void {
    this.isEditingReq = !!r;
    const defaultWhId = this.warehouses.length > 0 && this.warehouses[0].id ? this.warehouses[0].id : 1;
    this.currentReq = r
      ? { ...r, warehouseId: r.warehouseId || defaultWhId }
      : this.getEmptyReq();
    if (r?.id) {
      const existing = this.requisitionItems.filter((x) => x.requisitionId === r.id);
      this.currentReqItems = existing.length
        ? existing.map((i) => ({ ...i }))
        : [{ quantityRequested: 1, quantityApproved: 0, urgencyNote: '' }];
    } else {
      this.currentReqItems = [{ quantityRequested: 1, quantityApproved: 0, urgencyNote: '' }];
    }
    this.showReqModal = true;
    this.renderer.addClass(document.body, 'scroll-lock');
  }

  closeReqModal(): void {
    this.showReqModal = false;
    this.renderer.removeClass(document.body, 'scroll-lock');
  }

  addReqItem(): void {
    this.currentReqItems.push({
      quantityRequested: 1,
      quantityApproved: 0,
      urgencyNote: '',
    });
  }

  removeReqItem(idx: number): void {
    const item = this.currentReqItems[idx];
    if (item?.id) {
      this.reqItemService.delete(item.id).subscribe({
        next: () => this.loadRequisitionItems(),
      });
    }
    this.currentReqItems.splice(idx, 1);
  }

  saveReq(): void {
    if (!this.currentReq.requisitionNumber?.trim()) {
      this.notification.error('Informe o número da requisição.');
      return;
    }
    if (!this.currentReq.warehouseId) {
      this.currentReq.warehouseId =
        this.warehouses.length > 0 && this.warehouses[0].id ? this.warehouses[0].id : 1;
    }
    if (this.currentReq.status === 'APPROVED' && !this.currentReq.approvedAt) {
      this.currentReq.approvedAt = new Date().toISOString();
      this.currentReq.approvedBy = this.currentReq.approvedBy || 1;
    }

    this.requisitionService.save(this.currentReq).subscribe({
      next: (savedReq) => {
        const reqId = savedReq?.id || this.currentReq.id;
        if (reqId && this.currentReqItems.length > 0) {
          this.currentReqItems.forEach((item) => {
            if ((item.quantityRequested ?? 0) > 0 || item.urgencyNote?.trim()) {
              this.reqItemService
                .save({
                  ...item,
                  requisitionId: Number(reqId),
                  quantityRequested: Number(item.quantityRequested) || 1,
                  quantityApproved: Number(item.quantityApproved) || 0,
                  urgencyNote: item.urgencyNote || '',
                })
                .subscribe({
                  next: () => this.loadRequisitionItems(),
                  error: () => {},
                });
            }
          });
        }
        this.notification.success('Requisição e itens salvos com sucesso!');
        this.closeReqModal();
        this.loadRequisitions();
        this.loadRequisitionItems();
      },
      error: (err) => this.notification.error(err, 'Erro ao salvar requisição.'),
    });
  }

  approveReq(r: PurchaseRequisitionModel): void {
    if (!r.id) return;
    const payload: PurchaseRequisitionRequest = {
      ...r,
      status: 'APPROVED',
      approvedBy: r.approvedBy || 1,
      approvedAt: new Date().toISOString(),
    };
    this.requisitionService.save(payload).subscribe({
      next: () => {
        this.notification.success(`Requisição ${r.requisitionNumber} aprovada!`);
        this.loadRequisitions();
      },
      error: (err) => this.notification.error(err, 'Erro ao aprovar requisição.'),
    });
  }

  deleteReq(r: PurchaseRequisitionModel): void {
    if (!r.id) return;
    if (confirm(`Excluir requisição ${r.requisitionNumber}?`)) {
      this.requisitionService.delete(r.id).subscribe({
        next: () => {
          this.notification.success('Requisição excluída!');
          this.loadRequisitions();
        },
        error: (err) => this.notification.error(err, 'Erro ao excluir requisição.'),
      });
    }
  }

  getReqItemsCount(reqId?: number): number {
    if (!reqId) return 0;
    return this.requisitionItems.filter((i) => i.requisitionId === reqId).length;
  }

  // ---------------------------------------------------------------------------
  // 2. COTAÇÕES E ITENS DE COTAÇÃO (supplier-quotation / item)
  // ---------------------------------------------------------------------------
  loadQuotations(): void {
    this.quotationService.load({ size: 100 }).subscribe({
      next: (res) => (this.quotations = res.content || []),
    });
  }

  loadQuotationItems(): void {
    this.quotItemService.load({ size: 100 }).subscribe({
      next: (res) => (this.quotationItems = res.content || []),
    });
  }

  getEmptyQuot(): SupplierQuotationRequest {
    const sId = this.suppliers.length > 0 && this.suppliers[0].id ? this.suppliers[0].id : 1;
    return {
      quotationNumber: 'COT-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000),
      requisitionId: null,
      quotationDate: new Date().toISOString().split('T')[0],
      validUntil: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
      supplierId: sId,
      deliveryDays: 7,
      paymentTerms: '30 Dias',
      status: 'PENDING',
      totalAmount: 0,
      currency: 'AOA',
      exchangeRate: 1,
      notes: '',
      receivedAt: new Date().toISOString(),
      acceptedAt: null,
    };
  }

  openQuotModal(q?: SupplierQuotationModel): void {
    this.isEditingQuot = !!q;
    this.currentQuot = q ? { ...q } : this.getEmptyQuot();
    if (q?.id) {
      const existing = this.quotationItems.filter((x) => x.quotationId === q.id);
      this.currentQuotItems = existing.length
        ? existing.map((i) => ({ ...i }))
        : [
            {
              requisitionItemId: null,
              quantityOffered: 1,
              unitPrice: 0,
              discountPercent: 0,
              deliveryDays: q.deliveryDays || 7,
              notes: '',
            },
          ];
    } else {
      this.currentQuotItems = [
        {
          requisitionItemId: null,
          quantityOffered: 1,
          unitPrice: 0,
          discountPercent: 0,
          deliveryDays: 7,
          notes: '',
        },
      ];
    }
    this.showQuotModal = true;
    this.renderer.addClass(document.body, 'scroll-lock');
  }

  closeQuotModal(): void {
    this.showQuotModal = false;
    this.renderer.removeClass(document.body, 'scroll-lock');
  }

  addQuotItem(): void {
    this.currentQuotItems.push({
      requisitionItemId: null,
      quantityOffered: 1,
      unitPrice: 0,
      discountPercent: 0,
      deliveryDays: this.currentQuot.deliveryDays || 7,
      notes: '',
    });
  }

  removeQuotItem(idx: number): void {
    const item = this.currentQuotItems[idx];
    if (item?.id) {
      this.quotItemService.delete(item.id).subscribe({
        next: () => this.loadQuotationItems(),
      });
    }
    this.currentQuotItems.splice(idx, 1);
    this.recalcQuotationTotal();
  }

  getQuotItemSubtotal(item: SupplierQuotationItemRequest): number {
    const qty = Number(item.quantityOffered) || 0;
    const price = Number(item.unitPrice) || 0;
    const disc = Number(item.discountPercent) || 0;
    return qty * price * (1 - disc / 100);
  }

  recalcQuotationTotal(): void {
    if (this.currentQuotItems.length > 0) {
      const sum = this.currentQuotItems.reduce((acc, it) => acc + this.getQuotItemSubtotal(it), 0);
      if (sum > 0) {
        this.currentQuot.totalAmount = Math.round(sum * 100) / 100;
      }
    }
  }

  saveQuot(): void {
    if (!this.currentQuot.quotationNumber?.trim()) {
      this.notification.error('Informe o número da cotação.');
      return;
    }
    this.recalcQuotationTotal();
    if (this.currentQuot.status === 'ACCEPTED' && !this.currentQuot.acceptedAt) {
      this.currentQuot.acceptedAt = new Date().toISOString();
    }

    this.quotationService.save(this.currentQuot).subscribe({
      next: (savedQuot) => {
        const quotId = savedQuot?.id || this.currentQuot.id;
        if (quotId && this.currentQuotItems.length > 0) {
          this.currentQuotItems.forEach((item) => {
            if ((item.quantityOffered ?? 0) > 0) {
              this.quotItemService
                .save({
                  ...item,
                  quotationId: Number(quotId),
                  quantityOffered: Number(item.quantityOffered) || 1,
                  unitPrice: Number(item.unitPrice) || 0,
                  discountPercent: Number(item.discountPercent) || 0,
                  deliveryDays: Number(item.deliveryDays) || 7,
                  notes: item.notes || '',
                })
                .subscribe({
                  next: () => this.loadQuotationItems(),
                  error: () => {},
                });
            }
          });
        }
        this.notification.success('Cotação e condições comerciais salvas com sucesso!');
        this.closeQuotModal();
        this.loadQuotations();
        this.loadQuotationItems();
      },
      error: (err) => this.notification.error(err, 'Erro ao salvar cotação.'),
    });
  }

  /**
   * Converte uma Cotação aprovada/selecionada numa Purchase Order (Encomenda formal ao fornecedor)
   */
  createOrderFromQuotation(q: SupplierQuotationModel): void {
    if (q.status !== 'ACCEPTED' && q.id) {
      this.quotationService
        .save({ ...q, status: 'ACCEPTED', acceptedAt: new Date().toISOString() })
        .subscribe({ next: () => this.loadQuotations() });
    }
    const linkedReq = q.requisitionId
      ? this.requisitions.find((r) => r.id === q.requisitionId)
      : undefined;
    const wId =
      linkedReq?.warehouseId ||
      (this.warehouses.length > 0 && this.warehouses[0].id ? this.warehouses[0].id : 1);
    const deliveryDays = q.deliveryDays || 15;
    this.isEditingOrder = false;
    this.currentOrder = {
      orderNumber: 'PO-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000),
      supplierId: q.supplierId,
      warehouseId: wId,
      orderDate: new Date().toISOString().split('T')[0],
      expectedDeliveryDate: new Date(Date.now() + deliveryDays * 86400000).toISOString().split('T')[0],
      status: 'CONFIRMED',
      totalAmount: q.totalAmount || 0,
      createdBy: 1,
    };

    const qItems = this.quotationItems.filter((x) => x.quotationId === q.id);
    const defaultProdId = this.products.length > 0 && this.products[0].id ? this.products[0].id : 1;
    if (qItems.length > 0) {
      this.currentOrderItems = qItems.map((qi) => ({
        productId: defaultProdId,
        quantity: qi.quantityOffered,
        unitCost: qi.unitPrice * (1 - (qi.discountPercent || 0) / 100),
      }));
    } else {
      this.currentOrderItems = [
        {
          productId: defaultProdId,
          quantity: 1,
          unitCost: q.totalAmount || 0,
        },
      ];
    }

    this.activeTab = 'orders';
    this.showOrderModal = true;
    this.renderer.addClass(document.body, 'scroll-lock');
    this.notification.success(`A gerar Purchase Order a partir da Cotação ${q.quotationNumber}!`);
  }

  deleteQuot(q: SupplierQuotationModel): void {
    if (!q.id) return;
    if (confirm(`Excluir cotação ${q.quotationNumber}?`)) {
      this.quotationService.delete(q.id).subscribe({
        next: () => {
          this.notification.success('Cotação excluída!');
          this.loadQuotations();
        },
        error: (err) => this.notification.error(err, 'Erro ao excluir cotação.'),
      });
    }
  }

  getQuotItemsCount(quotId?: number): number {
    if (!quotId) return 0;
    return this.quotationItems.filter((i) => i.quotationId === quotId).length;
  }

  // ---------------------------------------------------------------------------
  // 3. ORDENS DE COMPRA E ITENS (purchase-order / item + recepções parciais)
  // ---------------------------------------------------------------------------
  loadOrders(): void {
    this.orderService.load({ size: 100 }).subscribe({
      next: (res) => (this.orders = res.content || []),
    });
  }

  loadOrderItems(): void {
    this.orderItemService.load({ size: 100 }).subscribe({
      next: (res) => (this.orderItems = res.content || []),
    });
  }

  getEmptyOrder(): PurchaseOrderRequest {
    const sId = this.suppliers.length > 0 && this.suppliers[0].id ? this.suppliers[0].id : 1;
    const wId = this.warehouses.length > 0 && this.warehouses[0].id ? this.warehouses[0].id : 1;
    return {
      orderNumber: 'OC-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000),
      orderDate: new Date().toISOString().split('T')[0],
      expectedDeliveryDate: new Date(Date.now() + 15 * 86400000).toISOString().split('T')[0],
      supplierId: sId,
      warehouseId: wId,
      status: 'PENDING',
      totalAmount: 0,
      createdBy: 1,
    };
  }

  openOrderModal(o?: PurchaseOrderModel): void {
    this.isEditingOrder = !!o;
    this.currentOrder = o ? { ...o } : this.getEmptyOrder();
    const defaultProdId = this.products.length > 0 && this.products[0].id ? this.products[0].id : 1;
    if (o?.id) {
      const existing = this.orderItems.filter((x) => x.purchaseOrderId === o.id);
      this.currentOrderItems = existing.length
        ? existing.map((i) => ({ ...i }))
        : [{ productId: defaultProdId, quantity: 1, unitCost: 0 }];
    } else {
      this.currentOrderItems = [{ productId: defaultProdId, quantity: 1, unitCost: 0 }];
    }
    this.showOrderModal = true;
    this.renderer.addClass(document.body, 'scroll-lock');
  }

  closeOrderModal(): void {
    this.showOrderModal = false;
    this.renderer.removeClass(document.body, 'scroll-lock');
  }

  addOrderItem(): void {
    const defaultProdId = this.products.length > 0 && this.products[0].id ? this.products[0].id : 1;
    this.currentOrderItems.push({
      productId: defaultProdId,
      quantity: 1,
      unitCost: 0,
    });
  }

  removeOrderItem(idx: number): void {
    const item = this.currentOrderItems[idx];
    if (item?.id) {
      this.orderItemService.delete(item.id).subscribe({
        next: () => this.loadOrderItems(),
      });
    }
    this.currentOrderItems.splice(idx, 1);
    this.recalcOrderTotal();
  }

  recalcOrderTotal(): void {
    if (this.currentOrderItems.length > 0) {
      const sum = this.currentOrderItems.reduce(
        (acc, it) => acc + (Number(it.quantity) || 0) * (Number(it.unitCost) || 0),
        0
      );
      if (sum > 0) {
        this.currentOrder.totalAmount = Math.round(sum * 100) / 100;
      }
    }
  }

  /**
   * Calcula a quantidade recebida e pendente de um item da Purchase Order
   * cruzando com GoodsReceipt e GoodsReceiptItem (suporte a recepções parciais)
   */
  getReceivedQtyForOrderItem(purchaseOrderId?: number, productId?: number): number {
    if (!purchaseOrderId || !productId) return 0;
    const poReceiptIds = this.receipts
      .filter((r) => r.purchaseOrderId === purchaseOrderId && r.id != null)
      .map((r) => r.id!);
    if (poReceiptIds.length === 0) return 0;
    return this.receiptItems
      .filter((ri) => poReceiptIds.includes(ri.receiptId) && ri.productId === productId)
      .reduce((sum, ri) => sum + (Number(ri.quantityReceived) || 0), 0);
  }

  getPendingQtyForOrderItem(purchaseOrderId?: number, item?: PurchaseOrderItemRequest): number {
    const ordered = Number(item?.quantity) || 0;
    const received = this.getReceivedQtyForOrderItem(purchaseOrderId, item?.productId);
    return Math.max(0, ordered - received);
  }

  getOrderReceptionSummary(orderId?: number): { ordered: number; received: number; pending: number } {
    if (!orderId) return { ordered: 0, received: 0, pending: 0 };
    const items = this.orderItems.filter((i) => i.purchaseOrderId === orderId);
    const ordered = items.reduce((s, i) => s + (Number(i.quantity) || 0), 0);
    const poReceiptIds = this.receipts
      .filter((r) => r.purchaseOrderId === orderId && r.id != null)
      .map((r) => r.id!);
    const received = this.receiptItems
      .filter((ri) => poReceiptIds.includes(ri.receiptId))
      .reduce((s, ri) => s + (Number(ri.quantityReceived) || 0), 0);
    return {
      ordered,
      received,
      pending: Math.max(0, ordered - received),
    };
  }

  saveOrder(): void {
    if (!this.currentOrder.orderNumber?.trim()) {
      this.notification.error('Informe o número da ordem de compra.');
      return;
    }
    this.recalcOrderTotal();

    this.orderService.save(this.currentOrder).subscribe({
      next: (savedOrder) => {
        const orderId = savedOrder?.id || this.currentOrder.id;
        if (orderId && this.currentOrderItems.length > 0) {
          this.currentOrderItems.forEach((item) => {
            if (item.productId && (item.quantity ?? 0) > 0) {
              this.orderItemService
                .save({
                  ...item,
                  purchaseOrderId: Number(orderId),
                  productId: Number(item.productId),
                  quantity: Number(item.quantity) || 1,
                  unitCost: Number(item.unitCost) || 0,
                })
                .subscribe({
                  next: () => this.loadOrderItems(),
                  error: () => {},
                });
            }
          });
        }
        this.notification.success('Ordem de compra e produtos salvos com sucesso!');
        this.closeOrderModal();
        this.loadOrders();
        this.loadOrderItems();
      },
      error: (err) => this.notification.error(err, 'Erro ao salvar ordem de compra.'),
    });
  }

  deleteOrder(o: PurchaseOrderModel): void {
    if (!o.id) return;
    if (confirm(`Excluir ordem de compra ${o.orderNumber}?`)) {
      this.orderService.delete(o.id).subscribe({
        next: () => {
          this.notification.success('Ordem de compra excluída!');
          this.loadOrders();
        },
        error: (err) => this.notification.error(err, 'Erro ao excluir ordem.'),
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 4. FATURAS DE FORNECEDOR (supplier-invoice: 3-Way Match PO + GoodsReceipt)
  // ---------------------------------------------------------------------------
  loadInvoices(): void {
    this.invoiceService.load({ size: 100 }).subscribe({
      next: (res) => (this.invoices = res.content || []),
    });
  }

  getEmptyInvoice(): SupplierInvoiceRequest {
    const sId = this.suppliers.length > 0 && this.suppliers[0].id ? this.suppliers[0].id : 1;
    return {
      supplierId: sId,
      purchaseOrderId: null,
      receiptId: null,
      invoiceNumber: 'FT-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000),
      invoiceDate: new Date().toISOString().split('T')[0],
      dueDate: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
      amount: 0,
      taxAmount: 0,
      totalAmount: 0,
      currency: 'AOA',
      exchangeRate: 1,
      status: 'PENDING',
      paymentTerms: '30 Dias',
      xmlUrl: '',
      notes: '',
      receivedAt: new Date().toISOString(),
    };
  }

  openInvoiceModal(i?: SupplierInvoiceModel): void {
    this.isEditingInvoice = !!i;
    this.currentInvoice = i ? { ...i } : this.getEmptyInvoice();
    this.showInvoiceModal = true;
    this.renderer.addClass(document.body, 'scroll-lock');
  }

  closeInvoiceModal(): void {
    this.showInvoiceModal = false;
    this.renderer.removeClass(document.body, 'scroll-lock');
  }

  onInvoicePoChange(): void {
    if (!this.currentInvoice.purchaseOrderId) return;
    const po = this.orders.find((o) => o.id === this.currentInvoice.purchaseOrderId);
    if (po) {
      this.currentInvoice.supplierId = po.supplierId;
      if (!this.currentInvoice.amount || this.currentInvoice.amount === 0) {
        this.currentInvoice.amount = po.totalAmount;
      }
      // Sugere automaticamente uma recepção (GoodsReceipt) ligada a esta PO, se existir
      const linkedReceipt = this.receipts.find((r) => r.purchaseOrderId === po.id);
      if (linkedReceipt && !this.currentInvoice.receiptId) {
        this.currentInvoice.receiptId = linkedReceipt.id;
      }
    }
  }

  saveInvoice(): void {
    if (!this.currentInvoice.invoiceNumber?.trim()) {
      this.notification.error('Informe o número da fatura.');
      return;
    }
    this.currentInvoice.totalAmount =
      (Number(this.currentInvoice.amount) || 0) + (Number(this.currentInvoice.taxAmount) || 0);
    if (!this.currentInvoice.receivedAt) {
      this.currentInvoice.receivedAt = new Date().toISOString();
    }

    this.invoiceService.save(this.currentInvoice).subscribe({
      next: () => {
        this.notification.success('Fatura de fornecedor registrada com sucesso!');
        this.closeInvoiceModal();
        this.loadInvoices();
      },
      error: (err) => this.notification.error(err, 'Erro ao registrar fatura.'),
    });
  }

  deleteInvoice(i: SupplierInvoiceModel): void {
    if (!i.id) return;
    if (confirm(`Excluir fatura ${i.invoiceNumber}?`)) {
      this.invoiceService.delete(i.id).subscribe({
        next: () => {
          this.notification.success('Fatura excluída!');
          this.loadInvoices();
        },
        error: (err) => this.notification.error(err, 'Erro ao excluir fatura.'),
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 5. CRONOGRAMA DE PAGAMENTOS (payment-schedule)
  // ---------------------------------------------------------------------------
  loadSchedules(): void {
    this.scheduleService.load({ size: 100 }).subscribe({
      next: (res) => (this.schedules = res.content || []),
    });
  }

  getEmptySchedule(): PaymentScheduleRequest {
    const invId = this.invoices.length > 0 && this.invoices[0].id ? this.invoices[0].id : 1;
    return {
      supplierInvoiceId: invId,
      dueDate: new Date(Date.now() + 15 * 86400000).toISOString().split('T')[0],
      scheduledAmount: 0,
      status: 'PENDING',
      paidAmount: 0,
      paidDate: null,
      paymentMethod: 'TRANSFER',
      transactionNumber: null,
      notes: '',
    };
  }

  openScheduleModal(s?: PaymentScheduleModel): void {
    this.isEditingSchedule = !!s;
    this.currentSchedule = s ? { ...s } : this.getEmptySchedule();
    this.showScheduleModal = true;
    this.renderer.addClass(document.body, 'scroll-lock');
  }

  closeScheduleModal(): void {
    this.showScheduleModal = false;
    this.renderer.removeClass(document.body, 'scroll-lock');
  }

  saveSchedule(): void {
    if (!this.currentSchedule.scheduledAmount || this.currentSchedule.scheduledAmount <= 0) {
      this.notification.error('Informe um valor programado válido.');
      return;
    }
    if (
      this.currentSchedule.status === 'PAID' &&
      (!this.currentSchedule.paidAmount || this.currentSchedule.paidAmount === 0)
    ) {
      this.currentSchedule.paidAmount = this.currentSchedule.scheduledAmount;
    }
    this.scheduleService.save(this.currentSchedule).subscribe({
      next: () => {
        this.notification.success('Cronograma de pagamento salvo!');
        this.closeScheduleModal();
        this.loadSchedules();
      },
      error: (err) => this.notification.error(err, 'Erro ao salvar pagamento.'),
    });
  }

  deleteSchedule(s: PaymentScheduleModel): void {
    if (!s.id) return;
    if (confirm(`Excluir parcela #${s.id}?`)) {
      this.scheduleService.delete(s.id).subscribe({
        next: () => {
          this.notification.success('Parcela excluída!');
          this.loadSchedules();
        },
        error: (err) => this.notification.error(err, 'Erro ao excluir parcela.'),
      });
    }
  }

  // ---------------------------------------------------------------------------
  // Helpers de Exibição
  // ---------------------------------------------------------------------------
  getSupplierName(id?: number | null): string {
    if (!id) return '-';
    const s = this.suppliers.find((x) => x.id === id);
    return s ? s.supplierName : `Fornecedor #${id}`;
  }

  getWarehouseName(id?: number | null): string {
    if (!id) return '-';
    const w = this.warehouses.find((x) => x.id === id);
    return w ? w.warehouseName : `Armazém #${id}`;
  }

  getRequisitionNumber(id?: number | null): string {
    if (!id) return '-';
    const r = this.requisitions.find((x) => x.id === id);
    return r ? r.requisitionNumber : `REQ #${id}`;
  }

  getOrderNumber(id?: number | null): string {
    if (!id) return '-';
    const o = this.orders.find((x) => x.id === id);
    return o ? o.orderNumber : `PO #${id}`;
  }

  getReceiptNumber(id?: number | null): string {
    if (!id) return '-';
    const r = this.receipts.find((x) => x.id === id);
    return r ? r.receiptNumber : `GR #${id}`;
  }

  getInvoiceNumber(id?: number | null): string {
    if (!id) return '-';
    const inv = this.invoices.find((x) => x.id === id);
    return inv ? inv.invoiceNumber : `Fatura #${id}`;
  }

  formatCurrency(v?: number): string {
    return (v || 0).toLocaleString('pt-AO') + ' Kz';
  }

  translateStatus(status?: string): string {
    if (!status) return '-';
    const map: Record<string, string> = {
      DRAFT: 'Rascunho',
      PENDING: 'Pendente',
      CONFIRMED: 'Confirmada',
      RECEIVED: 'Recebida',
      APPROVED: 'Aprovada',
      ACCEPTED: 'Aceite',
      REJECTED: 'Rejeitada',
      PAID: 'Pago',
      OVERDUE: 'Vencida',
      CANCELLED: 'Cancelado',
      EXPIRED: 'Expirada',
    };
    return map[status] || status;
  }

  translatePriority(priority?: string): string {
    if (!priority) return '-';
    const map: Record<string, string> = {
      LOW: 'Baixa',
      MEDIUM: 'Média',
      HIGH: 'Alta',
      URGENT: 'Urgente',
    };
    return map[priority] || priority;
  }

  translatePaymentMethod(method?: string): string {
    if (!method) return 'Transferência';
    const map: Record<string, string> = {
      TRANSFER: 'Transferência Bancária',
      CASH: 'Dinheiro',
      CARD: 'Cartão',
      CHECK: 'Cheque',
    };
    return map[method] || method;
  }

  // ---------------------------------------------------------------------------
  // FILTRAGEM & BUSCA
  // ---------------------------------------------------------------------------
  resetFilters(): void {
    this.searchTerm = '';
    this.statusFilter = 'all';
  }

  getFilteredOrders(): PurchaseOrderModel[] {
    let list = [...this.orders];
    if (this.statusFilter !== 'all') {
      list = list.filter((o) => o.status === this.statusFilter);
    }
    if (this.searchTerm?.trim()) {
      const term = this.searchTerm.toLowerCase().trim();
      list = list.filter(
        (o) =>
          (o.orderNumber && o.orderNumber.toLowerCase().includes(term)) ||
          this.getSupplierName(o.supplierId).toLowerCase().includes(term) ||
          this.getWarehouseName(o.warehouseId).toLowerCase().includes(term)
      );
    }
    return list;
  }

  getFilteredRequisitions(): PurchaseRequisitionModel[] {
    let list = [...this.requisitions];
    if (this.statusFilter !== 'all') {
      list = list.filter((r) => r.status === this.statusFilter);
    }
    if (this.searchTerm?.trim()) {
      const term = this.searchTerm.toLowerCase().trim();
      list = list.filter(
        (r) =>
          (r.requisitionNumber && r.requisitionNumber.toLowerCase().includes(term)) ||
          this.getWarehouseName(r.warehouseId).toLowerCase().includes(term) ||
          (r.notes && r.notes.toLowerCase().includes(term))
      );
    }
    return list;
  }

  getFilteredQuotations(): SupplierQuotationModel[] {
    let list = [...this.quotations];
    if (this.statusFilter !== 'all') {
      list = list.filter((q) => q.status === this.statusFilter);
    }
    if (this.searchTerm?.trim()) {
      const term = this.searchTerm.toLowerCase().trim();
      list = list.filter(
        (q) =>
          (q.quotationNumber && q.quotationNumber.toLowerCase().includes(term)) ||
          this.getSupplierName(q.supplierId).toLowerCase().includes(term)
      );
    }
    return list;
  }

  getFilteredInvoices(): SupplierInvoiceModel[] {
    let list = [...this.invoices];
    if (this.statusFilter !== 'all') {
      list = list.filter((i) => i.status === this.statusFilter);
    }
    if (this.searchTerm?.trim()) {
      const term = this.searchTerm.toLowerCase().trim();
      list = list.filter(
        (i) =>
          (i.invoiceNumber && i.invoiceNumber.toLowerCase().includes(term)) ||
          this.getSupplierName(i.supplierId).toLowerCase().includes(term)
      );
    }
    return list;
  }

  getFilteredSchedules(): PaymentScheduleModel[] {
    let list = [...this.schedules];
    if (this.statusFilter !== 'all') {
      list = list.filter((s) => s.status === this.statusFilter);
    }
    if (this.searchTerm?.trim()) {
      const term = this.searchTerm.toLowerCase().trim();
      list = list.filter(
        (s) =>
          (s.paymentMethod && s.paymentMethod.toLowerCase().includes(term)) ||
          this.getInvoiceNumber(s.supplierInvoiceId).toLowerCase().includes(term) ||
          (s.supplierInvoiceId != null && String(s.supplierInvoiceId).includes(term)) ||
          (s.transactionNumber != null && String(s.transactionNumber).includes(term))
      );
    }
    return list;
  }

  // ---------------------------------------------------------------------------
  // KPIs DE SUPORTE
  // ---------------------------------------------------------------------------
  getOrderTotalAmount(): number {
    return this.orders.reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0);
  }

  getConfirmedOrdersCount(): number {
    return this.orders.filter((o) => o.status === 'CONFIRMED' || o.status === 'RECEIVED').length;
  }

  getPendingOrdersCount(): number {
    return this.orders.filter((o) => o.status === 'PENDING' || o.status === 'DRAFT').length;
  }

  getApprovedRequisitionsCount(): number {
    return this.requisitions.filter((r) => r.status === 'APPROVED').length;
  }

  getPendingRequisitionsCount(): number {
    return this.requisitions.filter((r) => r.status === 'PENDING').length;
  }

  getUrgentRequisitionsCount(): number {
    return this.requisitions.filter((r) => r.priority === 'HIGH' || r.priority === 'URGENT').length;
  }

  getAcceptedQuotationsCount(): number {
    return this.quotations.filter((q) => q.status === 'ACCEPTED').length;
  }

  getInvoiceTotalAmount(): number {
    return this.invoices.reduce((sum, i) => sum + (Number(i.totalAmount) || 0), 0);
  }

  getPaidInvoicesCount(): number {
    return this.invoices.filter((i) => i.status === 'PAID').length;
  }

  getScheduleTotalAmount(): number {
    return this.schedules.reduce((sum, s) => sum + (Number(s.scheduledAmount) || 0), 0);
  }

  getSchedulePaidAmount(): number {
    return this.schedules.reduce((sum, s) => sum + (Number(s.paidAmount) || 0), 0);
  }

  getPendingSchedulesCount(): number {
    return this.schedules.filter((s) => s.status !== 'PAID').length;
  }
}