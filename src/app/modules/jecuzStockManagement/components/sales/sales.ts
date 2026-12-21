import { AfterViewInit, Component, ElementRef, HostListener, OnInit, Renderer2, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslatePipe } from '../../pipes/translate-pipe';

interface Sale { id: string; number: string; date: string; clientId: string; clientName: string; paymentMethod: string; total: number; status: string; }

@Component({
  selector: 'app-sales', standalone: true, imports: [CommonModule, FormsModule, TranslatePipe],
  templateUrl: './sales.html', styleUrls: ['./sales.scss']
})
export class Sales implements OnInit, AfterViewInit {
  private readonly renderer = inject(Renderer2);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  totalSales = 0; totalValue = 0;
  sales: Sale[] = []; filteredSales: Sale[] = [];
  searchTerm = ''; statusFilter = 'all';
  showModal = false; isEditing = false; current: Sale = this.getEmpty();
  clients = [{ id: '1', name: 'Empresa ABC' }, { id: '2', name: 'Comércio XYZ' }];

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
    this.sales = [
      { id: '1', number: 'VND-001', date: '18/05/2025', clientId: '1', clientName: 'Empresa ABC', paymentMethod: 'Transferência', total: 225000, status: 'completed' },
      { id: '2', number: 'VND-002', date: '18/05/2025', clientId: '2', clientName: 'Comércio XYZ', paymentMethod: 'Cartão', total: 85000, status: 'pending' },
    ];
    this.applyFilters();
  }
  getEmpty(): Sale { return { id: '', number: '', date: new Date().toISOString().split('T')[0], clientId: '', clientName: '', paymentMethod: 'Dinheiro', total: 0, status: 'completed' }; }
  applyFilters(): void { let f = [...this.sales]; if (this.searchTerm) { const t = this.searchTerm.toLowerCase(); f = f.filter(s => s.number.toLowerCase().includes(t) || s.clientName.toLowerCase().includes(t)); } if (this.statusFilter !== 'all') f = f.filter(s => s.status === this.statusFilter); this.filteredSales = f; this.updateStats(); }
  updateStats(): void { this.totalSales = this.sales.length; this.totalValue = this.sales.reduce((s, v) => s + v.total, 0); }
  resetFilters(): void { this.searchTerm = ''; this.statusFilter = 'all'; this.applyFilters(); }
  formatCurrency(v: number): string { return v.toLocaleString('pt-AO') + ' Kz'; }
  openModal(s?: Sale): void { this.isEditing = !!s; this.current = s ? { ...s } : { ...this.getEmpty(), number: 'VND-' + String(this.sales.length + 1).padStart(3, '0') }; this.showModal = true; this.renderer.addClass(document.body, 'scroll-lock'); }
  closeModal(): void { this.showModal = false; this.renderer.removeClass(document.body, 'scroll-lock'); }
  onClientSelect(): void { const c = this.clients.find(x => x.id === this.current.clientId); if (c) this.current.clientName = c.name; }
  save(): void { if (!this.current.clientName) { alert('Selecione um cliente!'); return; } if (this.isEditing) { const idx = this.sales.findIndex(x => x.id === this.current.id); if (idx !== -1) { this.sales[idx] = { ...this.current }; alert('Venda atualizada!'); } } else { this.current.id = String(this.sales.length + 1); this.sales.push({ ...this.current }); alert('Venda registada!'); } this.applyFilters(); this.closeModal(); }
  deleteSale(s: Sale): void { if (confirm('Excluir venda ' + s.number + '?')) { this.sales = this.sales.filter(x => x.id !== s.id); this.applyFilters(); } }
}