import{ TranslatePipe } from '../../../pipes/translate-pipe';
import { Component, Output, EventEmitter, OnInit, OnDestroy, Renderer2 } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

import{ LanguageService } from '../../../services/laguagem.service';
import { ThemeService } from '../../../services/theme.service';
import { AuthService } from '../../../../../jecuzAuth/auth.service/auth.service';
@Component({
  selector: 'app-menu-modal',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, TranslatePipe],
  templateUrl: './menu-modal.html',
  styleUrls: ['./menu-modal.scss']
})
export class MenuModal implements OnInit, OnDestroy {
  @Output() close = new EventEmitter<void>();
  isDarkMode: boolean = false;

  menuItems = [
    { path: '/stk/dashboard', icon: 'bi bi-speedometer2', labelKey: 'dashboard.title' },
    { path: '/stk/warehouses', icon: 'bi bi-building', labelKey: 'warehouses.title' },
    { path: '/stk/products', icon: 'bi bi-box-seam', labelKey: 'products.title' },
    {
      labelKey: 'movements.title',
      icon: 'bi bi-arrow-left-right',
      open: false,
      children: [
        { path: '/stk/stock-entry', icon: 'bi bi-arrow-down-circle', labelKey: 'movements.entry_title' },
        { path: '/stk/stock-exit', icon: 'bi bi-arrow-up-circle', labelKey: 'movements.output_title' },
        { path: '/stk/transfer', icon: 'bi bi-shuffle', labelKey: 'movements.transfer_title' },
        { path: '/stk/history', icon: 'bi bi-clock-history', labelKey: 'movements.history' }
      ]
    },
    {
      labelKey: 'purchases.title',
      icon: 'bi bi-bag-check',
      open: false,
      children: [
        { path: '/stk/purchases', icon: 'bi bi-cart-check', labelKey: 'purchases.orders' },
        { path: '/stk/purchase-requisitions', icon: 'bi bi-file-earmark-text', labelKey: 'purchases.requisitions' },
        { path: '/stk/supplier-quotations', icon: 'bi bi-clipboard-data', labelKey: 'purchases.quotations' },
        { path: '/stk/supplier-invoices', icon: 'bi bi-receipt', labelKey: 'purchases.invoices' },
        { path: '/stk/payment-schedules', icon: 'bi bi-calendar-check', labelKey: 'purchases.schedules' },
      ]
    },
    { path: '/stk/stock', icon: 'bi bi-pie-chart', labelKey: 'stock.title' },
    { path: '/stk/clients', icon: 'bi bi-people', labelKey: 'clients.title' },
    { path: '/stk/sales', icon: 'bi bi-cart', labelKey: 'sales.title' },
    {
      labelKey: 'invoicing.title',
      icon: 'bi bi-receipt',
      open: false,
      children: [
        { path: '/stk/invoices', icon: 'bi bi-file-earmark-text', labelKey: 'invoicing.invoices' },
        { path: '/stk/credit-notes', icon: 'bi bi-file-earmark-x', labelKey: 'invoicing.credit_notes' },
        { path: '/stk/delivery-notes', icon: 'bi bi-truck', labelKey: 'invoicing.delivery_notes' },
        { path: '/stk/payments', icon: 'bi bi-credit-card', labelKey: 'invoicing.payments' }
      ]
    },
    { path: '/stk/reports', icon: 'bi bi-graph-up', labelKey: 'reports.title' },
    { path: '/stk/users', icon: 'bi bi-person-badge', labelKey: 'users.title' },
    { path: '/stk/settings', icon: 'bi bi-gear', labelKey: 'settings.title' }
  ];

  constructor(
    private router: Router,
    private languageService: LanguageService,
    private themeService: ThemeService,
    private authService: AuthService,
    private renderer: Renderer2
  ) {
    this.isDarkMode = this.themeService.isDark();
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.updateActiveSubmenu();
    });
  }

  ngOnInit(): void {
    this.renderer.addClass(document.body, 'scroll-lock');
    this.updateActiveSubmenu();
  }

  ngOnDestroy(): void {
    this.renderer.removeClass(document.body, 'scroll-lock');
  }

  isSubmenuActive(item: any): boolean {
    if (!item.children) return false;
    const currentUrl = this.router.url;
    return item.children.some((child: any) => currentUrl.startsWith(child.path));
  }

  private updateActiveSubmenu(): void {
    this.menuItems.forEach(item => {
      if (item.children) {
        item.open = this.isSubmenuActive(item);
      }
    });
  }

  toggleSubmenu(item: any): void {
    item.open = !item.open;
  }

  closeModal(): void {
    this.renderer.removeClass(document.body, 'scroll-lock');
    this.close.emit();
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
    this.isDarkMode = this.themeService.isDark();
  }

  logout(): void {
    this.authService.logout();
    this.close.emit();
  }

  translate(key: string): string {
    return this.languageService.translate(key);
  }
}





