import { AfterViewInit, Component, ElementRef, HostListener, OnInit, Renderer2, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface GuideItem { id: string; productCode: string; productName: string; quantity: number; unitPrice: number; total: number; }
interface DeliveryNote { id: string; number: string; date: string; invoiceNumber: string; clientId: string; clientName: string; warehouse: string; carrier: string; trackingCode: string; items: GuideItem[]; subtotal: number; tax: number; total: number; status: string; }

@Component({
  selector: 'app-delivery-notes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './delivery-notes.html',
  styleUrls: ['./delivery-notes.scss']
})
export class DeliveryNotes implements OnInit, AfterViewInit {
  totalNotes = 0; totalValue = 0; inTransit = 0; delivered = 0;
  notes: DeliveryNote[] = []; filteredNotes: DeliveryNote[] = [];
  searchTerm = ''; statusFilter = 'all';
  showModal = false; isEditing = false;
  current: DeliveryNote = this.getEmpty(); currentItems: GuideItem[] = [];
  clients = [{ id: '1', name: 'Empresa ABC' }, { id: '2', name: 'Comércio XYZ' }];
  products = [{ code: 'P1', name: 'Notebook Dell', price: 450000 }, { code: 'P2', name: 'Monitor LG', price: 85000 }];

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
    this.notes = [
      { id: '1', number: 'GR-2025-001', date: '2025-05-10', invoiceNumber: 'FAT-2025-001', clientId: '1', clientName: 'Empresa ABC', warehouse: 'Norte', carrier: 'Transportadora X', trackingCode: 'TRK-123', items: [{ id: '1', productCode: 'P1', productName: 'Notebook Dell', quantity: 2, unitPrice: 450000, total: 900000 }], subtotal: 900000, tax: 126000, total: 1026000, status: 'delivered' },
      { id: '2', number: 'GR-2025-002', date: '2025-05-12', invoiceNumber: 'FAT-2025-002', clientId: '2', clientName: 'Comércio XYZ', warehouse: 'Sul', carrier: 'Transportadora Y', trackingCode: '', items: [{ id: '1', productCode: 'P2', productName: 'Monitor LG', quantity: 3, unitPrice: 85000, total: 255000 }], subtotal: 255000, tax: 35700, total: 290700, status: 'in_transit' },
    ];
    this.applyFilters();
  }

  getEmpty(): DeliveryNote { return { id: '', number: '', date: '', invoiceNumber: '', clientId: '', clientName: '', warehouse: 'Norte', carrier: '', trackingCode: '', items: [], subtotal: 0, tax: 0, total: 0, status: 'pending' }; }
  applyFilters(): void { let f = [...this.notes]; if (this.searchTerm) { const t = this.searchTerm.toLowerCase(); f = f.filter(n => n.number.toLowerCase().includes(t) || n.clientName.toLowerCase().includes(t)); } if (this.statusFilter !== 'all') f = f.filter(n => n.status === this.statusFilter); this.filteredNotes = f; this.updateStats(); }
  updateStats(): void { this.totalNotes = this.notes.length; this.totalValue = this.notes.reduce((s, n) => s + n.total, 0); this.inTransit = this.notes.filter(n => n.status === 'in_transit').length; this.delivered = this.notes.filter(n => n.status === 'delivered').length; }
  resetFilters(): void { this.searchTerm = ''; this.statusFilter = 'all'; this.applyFilters(); }
  formatCurrency(v: number): string { return v.toLocaleString('pt-AO') + ' Kz'; }
  openModal(note?: DeliveryNote): void { this.isEditing = !!note; this.current = note ? { ...note } : { ...this.getEmpty(), number: 'GR-' + new Date().getFullYear() + '-' + String(this.notes.length + 1).padStart(3, '0'), date: new Date().toISOString().split('T')[0] }; this.currentItems = note ? [...note.items] : []; this.showModal = true; this.renderer.addClass(document.body, 'scroll-lock'); }
  closeModal(): void { this.showModal = false; this.renderer.removeClass(document.body, 'scroll-lock'); }
  addItem(): void { this.currentItems.push({ id: String(this.currentItems.length + 1), productCode: '', productName: '', quantity: 1, unitPrice: 0, total: 0 }); }
  removeItem(i: number): void { this.currentItems.splice(i, 1); this.calculateTotals(); }
  onProductSelect(item: GuideItem): void { const p = this.products.find(x => x.code === item.productCode); if (p) { item.productName = p.name; item.unitPrice = p.price; item.total = item.quantity * p.price; } this.calculateTotals(); }
  onClientSelect(): void { const c = this.clients.find(x => x.id === this.current.clientId); if (c) this.current.clientName = c.name; }
  calculateTotals(): void { this.current.subtotal = this.currentItems.reduce((s, i) => s + (i.total || 0), 0); this.current.tax = Math.round(this.current.subtotal * 0.14); this.current.total = this.current.subtotal + this.current.tax; }
  save(): void { this.calculateTotals(); if (this.isEditing) { const idx = this.notes.findIndex(n => n.id === this.current.id); if (idx !== -1) this.notes[idx] = { ...this.current, items: [...this.currentItems] }; } else { this.current.id = String(this.notes.length + 1); this.current.items = [...this.currentItems]; this.notes.push({ ...this.current }); } this.applyFilters(); this.closeModal(); }
  markDelivered(n: DeliveryNote): void { n.status = 'delivered'; this.applyFilters(); }
  deleteNote(n: DeliveryNote): void { this.notes = this.notes.filter(x => x.id !== n.id); this.applyFilters(); }
}