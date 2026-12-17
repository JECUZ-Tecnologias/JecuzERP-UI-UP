import { Component, OnInit, OnDestroy, Renderer2 } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuModal } from '../menu-modal/menu-modal';
import { Router, NavigationEnd, RouterLink, RouterModule } from '@angular/router';

import { filter, Subscription } from 'rxjs';
import { SidebarService } from '../../../services/sidebar.service';
import{ LanguageService } from '../../../services/laguagem.service';
import { AuthService } from '../../../../../jecuzAuth/auth.service/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterModule, MenuModal],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.scss']
})
export class Navbar implements OnInit, OnDestroy {
[x: string]: any;
  // Estado dos menus
  userMenuOpen: boolean = false;
  showMenu: boolean = false;
  showNotifications: boolean = false;
  unreadCount: number = 5;

  // Dados do usuÃ¡rio
  userName: string = 'JosÃ© Machado';
  userEmail: string = 'jose.machado@jecuz.com';
  userRole: string = 'Administrador';
  userAvatar: string = 'img/user001.jpg';

  // TÃ­tulo da pÃ¡gina
  currentPageTitle: string = 'Dashboard';
  currentPageSubtitle: string = 'VisÃ£o geral do sistema';
  isMobile: boolean = false;

  // Subscriptions
  private routerSubscription: Subscription;
  private languageSubscription: Subscription;

  // Timeout para fechar menu do usuÃ¡rio
  private closeMenuTimeout: any;

  // ConfiguraÃ§Ã£o de tÃ­tulos por rota
  private pageConfig: { [key: string]: { titleKey: string, subtitleKey: string } } = {
    '/stock-management/dashboard': { titleKey: 'dashboard.title', subtitleKey: 'dashboard.subtitle' },
    '/stock-management/warehouses': { titleKey: 'warehouses.title', subtitleKey: 'warehouses.subtitle' },
    '/stock-management/products': { titleKey: 'products.title', subtitleKey: 'products.subtitle' },
    '/stock-management/movements': { titleKey: 'movements.title', subtitleKey: 'movements.subtitle' },
    '/stock-management/stock-entry': { titleKey: 'movements.entry_title', subtitleKey: 'movements.entry_subtitle' },
    '/stock-management/stock-exit': { titleKey: 'movements.output_title', subtitleKey: 'movements.output_subtitle' },
    '/stock-management/transfer': { titleKey: 'movements.transfer_title', subtitleKey: 'movements.transfer_subtitle' },
    '/stock-management/history': { titleKey: 'movements.history_title', subtitleKey: 'movements.history_subtitle' },
    '/stock-management/stock': { titleKey: 'stock.title', subtitleKey: 'stock.subtitle' },
    '/stock-management/clients': { titleKey: 'clients.title', subtitleKey: 'clients.subtitle' },
    '/stock-management/sales': { titleKey: 'sales.title', subtitleKey: 'sales.subtitle' },
    '/stock-management/reports': { titleKey: 'reports.title', subtitleKey: 'reports.subtitle' },
    '/stock-management/users': { titleKey: 'users.title', subtitleKey: 'users.subtitle' },
    '/stock-management/settings': { titleKey: 'settings.title', subtitleKey: 'settings.subtitle' },
    '/stock-management/profile': { titleKey: 'profile.title', subtitleKey: 'profile.subtitle' },
    '/stock-management/support': { titleKey: 'support.title', subtitleKey: 'support.subtitle' },
    '/stock-management/technical-support': { titleKey: 'support.tech_support_title', subtitleKey: 'support.tech_support_subtitle' },
    '/stock-management/faq': { titleKey: 'support.faq_title', subtitleKey: 'support.faq_subtitle' },
    '/stock-management/contact': { titleKey: 'support.contact_title', subtitleKey: 'support.contact_subtitle' },
    '/stock-management/terms': { titleKey: 'legal.terms_title', subtitleKey: 'legal.last_updated' },
    '/stock-management/privacy': { titleKey: 'footer.privacy', subtitleKey: 'legal.last_updated' },
    '/stock-management/cookies': { titleKey: 'cookies.title', subtitleKey: 'cookies.last_updated' },
    '/stock-management/invoices': { titleKey: 'invoicing.invoices', subtitleKey: 'invoicing.subtitle' },
    '/stock-management/credit-notes': { titleKey: 'invoicing.credit_notes', subtitleKey: 'invoicing.subtitle' },
    '/stock-management/delivery-notes': { titleKey: 'invoicing.delivery_notes', subtitleKey: 'invoicing.subtitle' },
    '/stock-management/payments': { titleKey: 'invoicing.payments', subtitleKey: 'invoicing.subtitle' },
    '/stock-management/purchases': { titleKey: 'purchases.orders', subtitleKey: 'purchases.title' },
    '/stock-management/purchase-orders': { titleKey: 'purchases.orders', subtitleKey: 'purchases.title' },
    '/stock-management/purchase-requisitions': { titleKey: 'purchases.requisitions', subtitleKey: 'purchases.title' },
    '/stock-management/supplier-quotations': { titleKey: 'purchases.quotations', subtitleKey: 'purchases.title' },
    '/stock-management/supplier-invoices': { titleKey: 'purchases.invoices', subtitleKey: 'purchases.title' },
    '/stock-management/payment-schedules': { titleKey: 'purchases.schedules', subtitleKey: 'purchases.title' },
    '/stock-management/notifications': { titleKey: 'notifications.title', subtitleKey: '' },
  };

  constructor(
    private router: Router,
    private sidebarService: SidebarService,
    private languageService: LanguageService,
    private authService: AuthService,
    private renderer: Renderer2
  ) {
    this.checkScreenSize();
    this.loadUserData();

    // Atualizar tÃ­tulo quando navegar
    this.routerSubscription = this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      this.updatePageTitle(event.urlAfterRedirects || event.url);
      this.closeAllMenus();
    });

    // Atualizar tÃ­tulo quando mudar idioma
    this.languageSubscription = this.languageService.language$.subscribe(() => {
      this.updatePageTitle(this.router.url);
      this.updateUserRole();
    });
  }

  ngOnInit(): void {
    this.updatePageTitle(this.router.url);
    window.addEventListener('resize', this.onResize.bind(this));
  }

  ngOnDestroy(): void {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
    if (this.languageSubscription) {
      this.languageSubscription.unsubscribe();
    }
    if (this.closeMenuTimeout) {
      clearTimeout(this.closeMenuTimeout);
    }
    window.removeEventListener('resize', this.onResize.bind(this));
    this.unlockScroll();
  }

  // ===== RESPONSIVIDADE =====
  onResize(): void {
    this.checkScreenSize();
  }

  checkScreenSize(): void {
    this.isMobile = window.innerWidth < 992;
  }

  // ===== SCROLL LOCK =====
  private lockScroll(): void {
    this.renderer.addClass(document.body, 'scroll-lock');
  }

  private unlockScroll(): void {
    this.renderer.removeClass(document.body, 'scroll-lock');
  }

  // ===== FECHAR MENUS =====
  closeAllMenus(): void {
    this.userMenuOpen = false;

  }

  // ===== TRADUÃ‡ÃƒO =====
  translate(key: string): string {
    return this.languageService.translate(key);
  }

  // ===== DADOS DO USUÃRIO =====
  loadUserData(): void {
    const email = this.authService.currentUserEmail;
    if (email) {
      this.userEmail = email;
      this.userName = email.split('@')[0];
    }
    this.updateUserRole();
  }

  updateUserRole(): void {
    const role = (this.authService.currentUserRoles[0] ?? 'admin').toLowerCase();

    switch (role) {
      case 'admin': this.userRole = this.translate('users.role_admin'); break;
      case 'manager': this.userRole = this.translate('users.role_manager'); break;
      case 'operator': this.userRole = this.translate('users.role_operator'); break;
      case 'viewer': this.userRole = this.translate('users.role_viewer'); break;
      default: this.userRole = this.translate('users.role_admin');
    }
  }

  // ===== TÃTULO DA PÃGINA =====
  updatePageTitle(url: string): void {
    const cleanUrl = url.split('?')[0].split('#')[0];

    if (this.pageConfig[cleanUrl]) {
      this.currentPageTitle = this.translate(this.pageConfig[cleanUrl].titleKey);
      this.currentPageSubtitle = this.translate(this.pageConfig[cleanUrl].subtitleKey);
    } else {
      let matchedRoute = '';
      for (const route in this.pageConfig) {
        if (cleanUrl.startsWith(route) && route !== '/') {
          if (route.length > matchedRoute.length) {
            matchedRoute = route;
          }
        }
      }

      if (matchedRoute) {
        this.currentPageTitle = this.translate(this.pageConfig[matchedRoute].titleKey);
        this.currentPageSubtitle = this.translate(this.pageConfig[matchedRoute].subtitleKey);
      } else {
        const path = cleanUrl.replace('/', '').replace(/-/g, ' ');
        this.currentPageTitle = this.capitalizeFirstLetter(path || 'Dashboard');
        this.currentPageSubtitle = '';
      }
    }
  }

  capitalizeFirstLetter(text: string): string {
    if (!text) return 'Dashboard';
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  // ===== SIDEBAR =====
  toggleMenu(): void { this.showMenu = !this.showMenu; }

  onToggleSidebar(): void {
    this.sidebarService.toggleSidebar();
  }

  // ===== MENU DO USUÃRIO (HOVER) =====
  openUserMenu(): void {
    // Limpar timeout pendente
    if (this.closeMenuTimeout) {
      clearTimeout(this.closeMenuTimeout);
      this.closeMenuTimeout = null;
    }

    this.userMenuOpen = true;
    if (this.showNotifications) {
      this.showNotifications = false;
      this.unlockScroll();
    }
  }

  closeUserMenu(): void {
    this.closeMenuTimeout = setTimeout(() => {
      this.userMenuOpen = false;
      this.closeMenuTimeout = null;
    }, 100);
  }

  closeUserMenuWithDelay(): void {
    this.closeMenuTimeout = setTimeout(() => {
      this.userMenuOpen = false;
      this.closeMenuTimeout = null;
    }, 100);
  }

  goToProfile(): void {
    if (this.closeMenuTimeout) {
      clearTimeout(this.closeMenuTimeout);
      this.closeMenuTimeout = null;
    }
    this.userMenuOpen = false;
    this.router.navigate(['/stock-management/profile']);
  }

  goToSettings(): void {
    if (this.closeMenuTimeout) {
      clearTimeout(this.closeMenuTimeout);
      this.closeMenuTimeout = null;
    }
    this.userMenuOpen = false;
    this.router.navigate(['/stock-management/settings']);
  }

  logout(): void {
    if (this.closeMenuTimeout) {
      clearTimeout(this.closeMenuTimeout);
      this.closeMenuTimeout = null;
    }
    this.userMenuOpen = false;
    if (confirm(this.translate('alerts.confirm_logout'))) {
      this.authService.logout();
    }
  }

}









