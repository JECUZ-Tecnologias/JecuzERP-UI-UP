import { AfterViewInit, Component, ElementRef, HostListener, OnInit, Renderer2, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface InvoiceItem { id: string; productCode: string; productName: string; quantity: number; unitPrice: number; total: number; }
interface Invoice { id: string; number: string; date: string; dueDate: string; clientId: string; clientName: string; items: InvoiceItem[]; subtotal: number; tax: number; discount: number; total: number; paymentMethod: string; paymentStatus: string; notes: string; }

@Component({
  selector: 'app-invoices',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './invoices.html',
  styleUrls: ['./invoices.scss']
})
export class Invoices implements OnInit, AfterViewInit {
  totalInvoices = 0; totalValue = 0; paidInvoices = 0; pendingInvoices = 0;
  invoices: Invoice[] = []; filteredInvoices: Invoice[] = [];
  searchTerm = ''; statusFilter = 'all';
  showModal = false; isEditing = false;
  current: Invoice = this.getEmpty(); currentItems: InvoiceItem[] = [];
  clients = [{ id: '1', name: 'Empresa ABC' }, { id: '2', name: 'Comércio XYZ' }];
  products = [{ code: 'P1', name: 'Notebook Dell', price: 450000 }, { code: 'P2', name: 'Monitor LG', price: 85000 }, { code: 'P3', name: 'Mouse Logitech', price: 3500 }];

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor(private renderer: Renderer2) {}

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
    this.invoices = [
      { id: '1', number: 'FAT-2025-001', date: '2025-05-10', dueDate: '2025-06-10', clientId: '1', clientName: 'Empresa ABC', items: [{ id: '1', productCode: 'P1', productName: 'Notebook Dell', quantity: 2, unitPrice: 450000, total: 900000 }], subtotal: 900000, tax: 126000, discount: 0, total: 1026000, paymentMethod: 'transfer', paymentStatus: 'paid', notes: '' },
      { id: '2', number: 'FAT-2025-002', date: '2025-05-12', dueDate: '2025-06-12', clientId: '2', clientName: 'Comércio XYZ', items: [{ id: '1', productCode: 'P2', productName: 'Monitor LG', quantity: 3, unitPrice: 85000, total: 255000 }], subtotal: 255000, tax: 35700, discount: 0, total: 290700, paymentMethod: 'card', paymentStatus: 'pending', notes: '' },
    ];
    this.applyFilters();
  }

  getEmpty(): Invoice { return { id: '', number: '', date: '', dueDate: '', clientId: '', clientName: '', items: [], subtotal: 0, tax: 0, discount: 0, total: 0, paymentMethod: 'transfer', paymentStatus: 'pending', notes: '' }; }
  applyFilters(): void { let f = [...this.invoices]; if (this.searchTerm) { const t = this.searchTerm.toLowerCase(); f = f.filter(i => i.number.toLowerCase().includes(t) || i.clientName.toLowerCase().includes(t)); } if (this.statusFilter !== 'all') f = f.filter(i => i.paymentStatus === this.statusFilter); this.filteredInvoices = f; this.updateStats(); }
  updateStats(): void { this.totalInvoices = this.invoices.length; this.totalValue = this.invoices.reduce((s, i) => s + i.total, 0); this.paidInvoices = this.invoices.filter(i => i.paymentStatus === 'paid').length; this.pendingInvoices = this.invoices.filter(i => i.paymentStatus === 'pending').length; }
  resetFilters(): void { this.searchTerm = ''; this.statusFilter = 'all'; this.applyFilters(); }
  getPaymentMethod(m: string): string { const map: any = { cash: 'Dinheiro', card: 'Cartão', transfer: 'Transferência' }; return map[m] || m; }
  getStatus(s: string): string { const map: any = { paid: 'Pago', pending: 'Pendente', overdue: 'Vencida' }; return map[s] || s; }
  formatCurrency(v: number): string { return v.toLocaleString('pt-AO') + ' Kz'; }
  openModal(invoice?: Invoice): void { this.isEditing = !!invoice; this.current = invoice ? { ...invoice } : { ...this.getEmpty(), number: 'FAT-' + new Date().getFullYear() + '-' + String(this.invoices.length + 1).padStart(3, '0'), date: new Date().toISOString().split('T')[0], dueDate: new Date(Date.now() + 30*86400000).toISOString().split('T')[0] }; this.currentItems = invoice ? [...invoice.items] : []; this.showModal = true; this.renderer.addClass(document.body, 'scroll-lock'); }
  closeModal(): void { this.showModal = false; this.renderer.removeClass(document.body, 'scroll-lock'); }
  addItem(): void { this.currentItems.push({ id: String(this.currentItems.length + 1), productCode: '', productName: '', quantity: 1, unitPrice: 0, total: 0 }); }
  removeItem(i: number): void { this.currentItems.splice(i, 1); this.calculateTotals(); }
  onProductSelect(item: InvoiceItem): void { const p = this.products.find(x => x.code === item.productCode); if (p) { item.productName = p.name; item.unitPrice = p.price; item.total = item.quantity * p.price; } this.calculateTotals(); }
  onClientSelect(): void { const c = this.clients.find(x => x.id === this.current.clientId); if (c) this.current.clientName = c.name; }
  calculateTotals(): void { this.current.subtotal = this.currentItems.reduce((s, i) => s + (i.total || 0), 0); this.current.tax = Math.round(this.current.subtotal * 0.14); this.current.total = this.current.subtotal + this.current.tax - (this.current.discount || 0); }
  save(): void { this.calculateTotals(); if (this.isEditing) { const idx = this.invoices.findIndex(i => i.id === this.current.id); if (idx !== -1) this.invoices[idx] = { ...this.current, items: [...this.currentItems] }; } else { this.current.id = String(this.invoices.length + 1); this.current.items = [...this.currentItems]; this.invoices.push({ ...this.current }); } this.applyFilters(); this.closeModal(); }
  deleteInvoice(i: Invoice): void { this.invoices = this.invoices.filter(x => x.id !== i.id); this.applyFilters(); }
}