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
    { path: '/stock-management/dashboard', icon: 'bi bi-speedometer2', labelKey: 'dashboard.title' },
    { path: '/stock-management/warehouses', icon: 'bi bi-building', labelKey: 'warehouses.title' },
    { path: '/stock-management/products', icon: 'bi bi-box-seam', labelKey: 'products.title' },
    {
      labelKey: 'movements.title',
      icon: 'bi bi-arrow-left-right',
      open: false,
      children: [
        { path: '/stock-management/stock-entry', icon: 'bi bi-arrow-down-circle', labelKey: 'movements.entry_title' },
        { path: '/stock-management/stock-exit', icon: 'bi bi-arrow-up-circle', labelKey: 'movements.output_title' },
        { path: '/stock-management/transfer', icon: 'bi bi-shuffle', labelKey: 'movements.transfer_title' },
        { path: '/stock-management/history', icon: 'bi bi-clock-history', labelKey: 'movements.history' }
      ]
    },
    {
      labelKey: 'purchases.title',
      icon: 'bi bi-bag-check',
      open: false,
      children: [
        { path: '/stock-management/purchases', icon: 'bi bi-cart-check', labelKey: 'purchases.orders' },
        { path: '/stock-management/purchase-requisitions', icon: 'bi bi-file-earmark-text', labelKey: 'purchases.requisitions' },
        { path: '/stock-management/supplier-quotations', icon: 'bi bi-clipboard-data', labelKey: 'purchases.quotations' },
        { path: '/stock-management/supplier-invoices', icon: 'bi bi-receipt', labelKey: 'purchases.invoices' },
        { path: '/stock-management/payment-schedules', icon: 'bi bi-calendar-check', labelKey: 'purchases.schedules' },
      ]
    },
    { path: '/stock-management/stock', icon: 'bi bi-pie-chart', labelKey: 'stock.title' },
    { path: '/stock-management/clients', icon: 'bi bi-people', labelKey: 'clients.title' },
    { path: '/stock-management/sales', icon: 'bi bi-cart', labelKey: 'sales.title' },
    {
      labelKey: 'invoicing.title',
      icon: 'bi bi-receipt',
      open: false,
      children: [
        { path: '/stock-management/invoices', icon: 'bi bi-file-earmark-text', labelKey: 'invoicing.invoices' },
        { path: '/stock-management/credit-notes', icon: 'bi bi-file-earmark-x', labelKey: 'invoicing.credit_notes' },
        { path: '/stock-management/delivery-notes', icon: 'bi bi-truck', labelKey: 'invoicing.delivery_notes' },
        { path: '/stock-management/payments', icon: 'bi bi-credit-card', labelKey: 'invoicing.payments' }
      ]
    },
    { path: '/stock-management/reports', icon: 'bi bi-graph-up', labelKey: 'reports.title' },
    { path: '/stock-management/users', icon: 'bi bi-person-badge', labelKey: 'users.title' },
    { path: '/stock-management/settings', icon: 'bi bi-gear', labelKey: 'settings.title' }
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





