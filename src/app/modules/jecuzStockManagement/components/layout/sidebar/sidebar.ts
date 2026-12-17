import { Component, HostListener, OnInit, Output, EventEmitter, Renderer2, OnDestroy, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { SidebarService } from '../../../services/sidebar.service';
import { ThemeService } from '../../../services/theme.service';
import{ LanguageService } from '../../../services/laguagem.service';
import{ TranslatePipe } from '../../../pipes/translate-pipe';
import { AuthService } from '../../../../../jecuzAuth/auth.service/auth.service';

declare var bootstrap: any;

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, TranslatePipe],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.scss']
})
export class Sidebar implements OnInit, OnDestroy, AfterViewInit {
  @Output() sidebarStateChanged = new EventEmitter<{ collapsed: boolean, hidden: boolean }>();
  @ViewChild('logoutModal') logoutModal!: ElementRef;

  isCollapsed: boolean = false;
  isMobile: boolean = false;
  isHidden: boolean = false;
  isDarkMode: boolean = false;

  private sidebarSubscription: Subscription;
  private modalInstance: any;

  menuItems = [
    { path: '/stock-management/dashboard', icon: 'bi bi-speedometer2', labelKey: 'dashboard.title', exact: true },
    { path: '/stock-management/warehouses', icon: 'bi bi-building', labelKey: 'warehouses.title', exact: false },
    { path: '/stock-management/products', icon: 'bi bi-box-seam', labelKey: 'products.title', exact: false },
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
        { path: '/stock-management/payment-schedules', icon: 'bi bi-calendar-check', labelKey: 'purchases.schedules' }
      ]
    },
    { path: '/stock-management/stock', icon: 'bi bi-pie-chart', labelKey: 'stock.title', exact: false },
    { path: '/stock-management/clients', icon: 'bi bi-people', labelKey: 'clients.title', exact: false },
    { path: '/stock-management/sales', icon: 'bi bi-cart', labelKey: 'sales.title', exact: false },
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
    { path: '/stock-management/reports', icon: 'bi bi-graph-up', labelKey: 'reports.title', exact: false },
    { path: '/stock-management/users', icon: 'bi bi-person-badge', labelKey: 'users.title', exact: false },
    { path: '/stock-management/settings', icon: 'bi bi-gear', labelKey: 'settings.title', exact: false }
  ];

  constructor(
    private router: Router,
    private renderer: Renderer2,
    private sidebarService: SidebarService,
    private themeService: ThemeService,
    private languageService: LanguageService,
    private authService: AuthService
  ) {
    this.sidebarSubscription = this.sidebarService.toggleSidebar$.subscribe(() => {
      this.handleToggleSidebar();
    });
    this.isDarkMode = this.themeService.isDark();
  }

  ngOnInit(): void {
    this.checkScreenSize();
    this.restoreState();
    this.emitState();
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      if (this.logoutModal && typeof bootstrap !== 'undefined') {
        try {
          this.modalInstance = new bootstrap.Modal(this.logoutModal.nativeElement);
          console.log('Modal inicializado com sucesso');
        } catch (error) {
          console.error('Erro ao inicializar modal:', error);
        }
      }
    }, 100);
  }

  ngOnDestroy(): void {
    if (this.sidebarSubscription) {
      this.sidebarSubscription.unsubscribe();
    }
    this.unlockScroll();
    if (this.modalInstance) {
      this.modalInstance.hide();
      this.modalInstance.dispose();
    }
  }

  @HostListener('window:resize')
  onResize() {
    const wasMobile = this.isMobile;
    this.checkScreenSize();

    if (wasMobile && !this.isMobile) {
      this.unlockScroll();
    }
  }

  checkScreenSize(): void {
    const wasMobile = this.isMobile;
    this.isMobile = window.innerWidth < 992;

    if (this.isMobile) {
      this.isHidden = true;
      this.isCollapsed = false;
    } else {
      this.isHidden = false;
      if (wasMobile) {
        this.restoreState();
        this.unlockScroll();
      }
    }
    this.emitState();
  }

  restoreState(): void {
    if (!this.isMobile) {
      const savedState = localStorage.getItem('sidebarCollapsed');
      this.isCollapsed = savedState === 'true';
    }
  }

  private lockScroll(): void {
    this.renderer.addClass(document.body, 'sidebar-open');
    this.renderer.setStyle(document.body, 'overflow', 'hidden');
    this.renderer.setStyle(document.body, 'position', 'fixed');
    this.renderer.setStyle(document.body, 'width', '100%');
  }

  private unlockScroll(): void {
    this.renderer.removeClass(document.body, 'sidebar-open');
    this.renderer.removeStyle(document.body, 'overflow');
    this.renderer.removeStyle(document.body, 'position');
    this.renderer.removeStyle(document.body, 'width');
  }

  handleToggleSidebar(): void {
    if (this.isMobile) {
      this.isHidden = !this.isHidden;
      if (!this.isHidden) {
        this.lockScroll();
      } else {
        this.unlockScroll();
      }
    } else {
      this.isCollapsed = !this.isCollapsed;
      localStorage.setItem('sidebarCollapsed', String(this.isCollapsed));
    }
    this.emitState();
  }

  closeSidebar(): void {
    if (this.isMobile) {
      this.isHidden = true;
      this.unlockScroll();
      this.emitState();
    }
  }

  closeMobileSidebar(): void {
    if (this.isMobile && !this.isHidden) {
      this.isHidden = true;
      this.unlockScroll();
      this.emitState();
    }
  }

  toggleSubmenu(item: any): void {
    if (!this.isMobile && this.isCollapsed) {
      return;
    }
    item.open = !item.open;
  }

  emitState(): void {
    this.sidebarStateChanged.emit({
      collapsed: this.isCollapsed,
      hidden: this.isHidden
    });
  }

  // MÃ©todo para alternar o tema
  toggleTheme(): void {
    this.themeService.toggleTheme();
    this.isDarkMode = this.themeService.isDark();
  }

  openLogoutModal(): void {
    console.log('Abrindo modal de logout');
    if (this.modalInstance) {
      this.modalInstance.show();
    } else {
      console.error('Modal nÃ£o inicializado');
      if (confirm(this.languageService.translate('common.confirm'))) {
        this.confirmLogout();
      }
    }
  }

  confirmLogout(): void {
    if (this.modalInstance) {
      this.modalInstance.hide();
    }
    this.authService.logout();
  }

  cancelLogout(): void {
    console.log('Cancelando logout');
    if (this.modalInstance) {
      this.modalInstance.hide();
    }
  }

  logout(): void {
    this.openLogoutModal();
  }

  isActive(route: string): boolean {
    return this.router.url === route;
  }

  isChildActive(children: any[]): boolean {
    if (!children) return false;
    return children.some(child => this.router.url === child.path);
  }

  translate(key: string): string {
    return this.languageService.translate(key);
  }
}