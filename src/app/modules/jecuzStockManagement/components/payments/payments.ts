import { AfterViewInit, Component, ElementRef, HostListener, OnInit, Renderer2, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Payment { id: string; number: string; date: string; invoiceNumber: string; clientId: string; clientName: string; amount: number; method: string; status: string; reference: string; }

@Component({
  selector: 'app-payments',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './payments.html',
  styleUrls: ['./payments.scss']
})
export class Payments implements OnInit, AfterViewInit {
  totalPayments = 0; totalAmount = 0; completedPayments = 0; pendingPayments = 0;
  payments: Payment[] = []; filteredPayments: Payment[] = [];
  searchTerm = ''; statusFilter = 'all'; methodFilter = 'all';
  showModal = false; isEditing = false;
  current: Payment = this.getEmpty();
  clients = [{ id: '1', name: 'Empresa ABC' }, { id: '2', name: 'Comércio XYZ' }];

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
    this.payments = [
      { id: '1', number: 'PAG-2025-001', date: '2025-05-10', invoiceNumber: 'FAT-2025-001', clientId: '1', clientName: 'Empresa ABC', amount: 1026000, method: 'transfer', status: 'completed', reference: 'TRF-123456' },
      { id: '2', number: 'PAG-2025-002', date: '2025-05-12', invoiceNumber: 'FAT-2025-002', clientId: '2', clientName: 'Comércio XYZ', amount: 290700, method: 'card', status: 'pending', reference: '' },
    ];
    this.applyFilters();
  }

  getEmpty(): Payment { return { id: '', number: '', date: '', invoiceNumber: '', clientId: '', clientName: '', amount: 0, method: 'transfer', status: 'completed', reference: '' }; }
  applyFilters(): void { let f = [...this.payments]; if (this.searchTerm) { const t = this.searchTerm.toLowerCase(); f = f.filter(p => p.number.toLowerCase().includes(t) || p.clientName.toLowerCase().includes(t)); } if (this.statusFilter !== 'all') f = f.filter(p => p.status === this.statusFilter); if (this.methodFilter !== 'all') f = f.filter(p => p.method === this.methodFilter); this.filteredPayments = f; this.updateStats(); }
  updateStats(): void { this.totalPayments = this.payments.length; this.totalAmount = this.payments.reduce((s, p) => s + p.amount, 0); this.completedPayments = this.payments.filter(p => p.status === 'completed').length; this.pendingPayments = this.payments.filter(p => p.status === 'pending').length; }
  resetFilters(): void { this.searchTerm = ''; this.statusFilter = 'all'; this.methodFilter = 'all'; this.applyFilters(); }
  getMethod(m: string): string { const map: any = { cash: 'Dinheiro', card: 'Cartão', transfer: 'Transferência' }; return map[m] || m; }
  formatCurrency(v: number): string { return v.toLocaleString('pt-AO') + ' Kz'; }
  openModal(payment?: Payment): void { this.isEditing = !!payment; this.current = payment ? { ...payment } : { ...this.getEmpty(), number: 'PAG-' + new Date().getFullYear() + '-' + String(this.payments.length + 1).padStart(3, '0'), date: new Date().toISOString().split('T')[0] }; this.showModal = true; this.renderer.addClass(document.body, 'scroll-lock'); }
  closeModal(): void { this.showModal = false; this.renderer.removeClass(document.body, 'scroll-lock'); }
  onClientSelect(): void { const c = this.clients.find(x => x.id === this.current.clientId); if (c) this.current.clientName = c.name; }
  save(): void { if (this.isEditing) { const idx = this.payments.findIndex(p => p.id === this.current.id); if (idx !== -1) this.payments[idx] = { ...this.current }; } else { this.current.id = String(this.payments.length + 1); this.payments.push({ ...this.current }); } this.applyFilters(); this.closeModal(); }
  deletePayment(p: Payment): void { this.payments = this.payments.filter(x => x.id !== p.id); this.applyFilters(); }
}