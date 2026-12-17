import { Component, EventEmitter, OnDestroy, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, Subscription } from 'rxjs';

/** Títulos por rota (prefixo mais longo ganha). Acrescenta aqui as rotas novas. */
const PAGE_TITLES: Record<string, string> = {
  '/portal/dashboard': 'Dashboard',
  '/portal/profile/personal': 'Meu Perfil',
  '/portal/profile/professional': 'Dados Profissionais',
  '/portal/profile/edit': 'Editar Perfil',
  '/portal/notifications': 'Notificações',
  '/portal/my-team': 'Minha Equipa',
  '/portal/organogram': 'Organograma',
  '/portal/employee-directory': 'Diretório',
  '/portal/helpdesk': 'Atendimento',
  '/portal/payments': 'Remuneração',
  '/portal/vacation': 'Férias e Licenças',
  '/portal/documents': 'Documentos',
  '/portal/requests': 'Pedidos',
};

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './header.html',
  styleUrls: ['./header.scss'],
})
export class Header implements OnInit, OnDestroy {
  @Output() openMobileSidebar = new EventEmitter<void>();

  readonly moduleName = 'Portal do Colaborador';
  currentPageTitle = '';

  showUserMenu = false;
  showLogoutModal = false;

  // TODO: ligar ao serviço de notificações / mensagens
  notificationsCount = 3;
  messagesCount = 1;

  // TODO: ligar ao utilizador autenticado (sem foto → mostra a inicial do nome)
  currentUser = {
    name: 'John Doe',
    role: 'Analista de TI',
    email: 'john.doe@empresa.com',
    avatar: '',
  };

  private sub?: Subscription;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.updateTitle(this.router.url);
    this.sub = this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        this.updateTitle(e.urlAfterRedirects || e.url);
        this.showUserMenu = false;
      });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  private updateTitle(url: string): void {
    const clean = url.split('?')[0].split('#')[0];
    let match = '';
    for (const route of Object.keys(PAGE_TITLES)) {
      if (clean.startsWith(route) && route.length > match.length) match = route;
    }
    if (match) {
      this.currentPageTitle = PAGE_TITLES[match];
      return;
    }
    const last = clean.split('/').filter(Boolean).pop() ?? '';
    const text = last.replace(/-/g, ' ');
    this.currentPageTitle = text ? text.charAt(0).toUpperCase() + text.slice(1) : '';
  }

  onToggleSidebar() {
    this.openMobileSidebar.emit();
  }

  toggleUserMenu() {
    this.showUserMenu = !this.showUserMenu;
  }

  closeUserMenu() {
    this.showUserMenu = false;
  }

  openLogoutModal() {
    this.showLogoutModal = true;
    this.showUserMenu = false;
  }

  closeLogoutModal() {
    this.showLogoutModal = false;
  }

  confirmLogout() {
    this.closeLogoutModal();
    // TODO: chamar o serviço de autenticação (logout) e navegar para o login
    console.log('Sessão terminada');
  }
}