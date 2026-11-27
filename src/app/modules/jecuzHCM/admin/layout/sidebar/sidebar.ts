import { Component, Input, Output, EventEmitter, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';

interface MenuItem {
  label: string;
  icon: string;
  route: string;
  disabled?: boolean;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.scss'],
})
export class Sidebar implements OnInit {
  /** Controlado pelo Layout: true quando o modal deve aparecer */
  @Input() mobileOpen = false;
  /** Emitido quando o utilizador pede para fechar (backdrop, X, link) */
  @Output() closeMobile = new EventEmitter<void>();

  /** Dados do utilizador logado */
  currentUser = {
    name: '',
    email: '',
    avatar: '',
    role: '',
  };

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.currentUser.name = localStorage.getItem('user_name') || 'Utilizador';
    this.currentUser.email = localStorage.getItem('user_email') || 'sem@email.com';
    this.currentUser.avatar = localStorage.getItem('user_avatar') || '';
    this.currentUser.role = localStorage.getItem('user_role') || 'Colaborador';
  }

  onCloseMobile(): void {
    this.closeMobile.emit();
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event): void {
    const target = event.target as HTMLElement;
    if (
      this.mobileOpen &&
      !target.closest('.sidebar-root') &&
      !target.closest('.hamburger-btn')
    ) {
      this.onCloseMobile();
    }
  }

  menuItems: MenuItem[] = [
    { label: 'Dashboard', icon: 'bi-speedometer2', route: '/hcm/dashboard' },
    { label: 'Gestão de Colaboradores', icon: 'bi-people', route: '/hcm/gestao/colaboradores' },
    { label: 'Gestão de Processamento', icon: 'bi-briefcase', route: '/hcm/processamento' },
    { label: 'Folha de Pagamento', icon: 'bi-credit-card-2-front', route: '/hcm/folha/pagamento' },
    { label: 'Gestão de Assiduidade', icon: 'bi-calendar-x', route: '/hcm/assiduidade' },
    { label: 'Gestão de Férias', icon: 'bi-suitcase', route: '/hcm/ferias' },
    { label: 'Horas Extraordinárias', icon: 'bi-clock-history', route: '/hcm/horas-extraordinarias' },
    { label: 'Gestão de Bónus', icon: 'bi-cash-stack', route: '/hcm/bonus' },
    { label: 'Incentivos', icon: 'bi-cash-coin', route: '/hcm/incentivos' },
    { label: 'Justificações de Ausência', icon: 'bi-file-earmark-text', route: '/hcm/justificacoes-ausencia' },
    { label: 'Configurações', icon: 'bi-gear', route: '/hcm/configuracoes' },
  ];
}