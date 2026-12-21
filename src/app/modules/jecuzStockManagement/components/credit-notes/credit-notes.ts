import { AfterViewInit, Component, ElementRef, HostListener, OnInit, Renderer2, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface NoteItem { id: string; productCode: string; productName: string; quantity: number; unitPrice: number; total: number; }
interface CreditNote { id: string; number: string; date: string; invoiceNumber: string; clientId: string; clientName: string; items: NoteItem[]; subtotal: number; tax: number; total: number; reason: string; status: string; }

@Component({
  selector: 'app-credit-notes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './credit-notes.html',
  styleUrls: ['./credit-notes.scss']
})
export class CreditNotes implements OnInit, AfterViewInit {
  totalNotes = 0; totalValue = 0; approvedNotes = 0; pendingNotes = 0;
  notes: CreditNote[] = []; filteredNotes: CreditNote[] = [];
  searchTerm = ''; statusFilter = 'all';
  showModal = false; isEditing = false;
  current: CreditNote = this.getEmpty(); currentItems: NoteItem[] = [];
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
      { id: '1', number: 'NC-2025-001', date: '2025-05-15', invoiceNumber: 'FAT-2025-001', clientId: '1', clientName: 'Empresa ABC', items: [{ id: '1', productCode: 'P1', productName: 'Notebook Dell', quantity: 1, unitPrice: 450000, total: 450000 }], subtotal: 450000, tax: 63000, total: 513000, reason: 'Produto Danificado', status: 'approved' },
      { id: '2', number: 'NC-2025-002', date: '2025-05-16', invoiceNumber: 'FAT-2025-002', clientId: '2', clientName: 'Comércio XYZ', items: [{ id: '1', productCode: 'P2', productName: 'Monitor LG', quantity: 1, unitPrice: 85000, total: 85000 }], subtotal: 85000, tax: 11900, total: 96900, reason: 'Devolução', status: 'pending' },
    ];
    this.applyFilters();
  }

  getEmpty(): CreditNote { return { id: '', number: '', date: '', invoiceNumber: '', clientId: '', clientName: '', items: [], subtotal: 0, tax: 0, total: 0, reason: 'Devolução', status: 'pending' }; }
  applyFilters(): void { let f = [...this.notes]; if (this.searchTerm) { const t = this.searchTerm.toLowerCase(); f = f.filter(n => n.number.toLowerCase().includes(t) || n.clientName.toLowerCase().includes(t)); } if (this.statusFilter !== 'all') f = f.filter(n => n.status === this.statusFilter); this.filteredNotes = f; this.updateStats(); }
  updateStats(): void { this.totalNotes = this.notes.length; this.totalValue = this.notes.reduce((s, n) => s + n.total, 0); this.approvedNotes = this.notes.filter(n => n.status === 'approved').length; this.pendingNotes = this.notes.filter(n => n.status === 'pending').length; }
  resetFilters(): void { this.searchTerm = ''; this.statusFilter = 'all'; this.applyFilters(); }
  formatCurrency(v: number): string { return v.toLocaleString('pt-AO') + ' Kz'; }
  openModal(note?: CreditNote): void { this.isEditing = !!note; this.current = note ? { ...note } : { ...this.getEmpty(), number: 'NC-' + new Date().getFullYear() + '-' + String(this.notes.length + 1).padStart(3, '0'), date: new Date().toISOString().split('T')[0] }; this.currentItems = note ? [...note.items] : []; this.showModal = true; this.renderer.addClass(document.body, 'scroll-lock'); }
  closeModal(): void { this.showModal = false; this.renderer.removeClass(document.body, 'scroll-lock'); }
  addItem(): void { this.currentItems.push({ id: String(this.currentItems.length + 1), productCode: '', productName: '', quantity: 1, unitPrice: 0, total: 0 }); }
  removeItem(i: number): void { this.currentItems.splice(i, 1); this.calculateTotals(); }
  onProductSelect(item: NoteItem): void { const p = this.products.find(x => x.code === item.productCode); if (p) { item.productName = p.name; item.unitPrice = p.price; item.total = item.quantity * p.price; } this.calculateTotals(); }
  onClientSelect(): void { const c = this.clients.find(x => x.id === this.current.clientId); if (c) this.current.clientName = c.name; }
  calculateTotals(): void { this.current.subtotal = this.currentItems.reduce((s, i) => s + (i.total || 0), 0); this.current.tax = Math.round(this.current.subtotal * 0.14); this.current.total = this.current.subtotal + this.current.tax; }
  save(): void { this.calculateTotals(); if (this.isEditing) { const idx = this.notes.findIndex(n => n.id === this.current.id); if (idx !== -1) this.notes[idx] = { ...this.current, items: [...this.currentItems] }; } else { this.current.id = String(this.notes.length + 1); this.current.items = [...this.currentItems]; this.notes.push({ ...this.current }); } this.applyFilters(); this.closeModal(); }
  approve(n: CreditNote): void { n.status = 'approved'; this.applyFilters(); }
  deleteNote(n: CreditNote): void { this.notes = this.notes.filter(x => x.id !== n.id); this.applyFilters(); }
}