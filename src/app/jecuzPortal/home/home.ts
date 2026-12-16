import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.scss'],
})
export class Home implements OnInit {
  showNotifications = false;
  userMenuOpen = false;
  showLogoutModal = false;

  currentUser = {
    name: '',
    email: '',
    avatar: '',
  };

  notifications = [
    {
      id: 1,
      icon: 'bi-info-circle-fill',
      iconClass: 'icon-info',
      title: 'Bem-vindo ao JECUZ ERP',
      message: 'A versão 2.4.0 está pronta para instalação.',
      time: 'Há 2 horas',
    },
    {
      id: 2,
      icon: 'bi-exclamation-triangle-fill',
      iconClass: 'icon-warning',
      title: 'Processamento pendente',
      message: 'A folha de pagamento de Julho ainda não foi fechada.',
      time: 'Ontem',
    },
  ];

  modules = [
    {
      id: 1,
      label: 'Gestão de Capital Humano',
      icon: 'people',
      route: '/hcm/dashboard',
      color: 'blue',
    },
    {
      id: 2,
      label: 'Reconciliação Bancária',
      icon: 'arrow-repeat',
      route: '/recons/dashboard',
      color: 'teal',
    },
    {
      id: 5,
      label: 'Gestão de Stock',
      icon: 'box-seam',
      route: '/stock-management/dashboard',
      color: 'green',
    },
    {
      id: 3,
      label: 'Portal do Colaborador',
      icon: 'person-badge',
      route: '/portal/dashboard',
      color: 'purple',
    },
    {
      id: 4,
      label: 'Website do Colaborador',
      icon: 'globe2',
      route: '/staff-website',
      color: 'blue',
    },
  ];

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.currentUser.name = localStorage.getItem('user_name') || 'Utilizador';
    this.currentUser.email = localStorage.getItem('user_email') || 'sem@email.com';
    this.currentUser.avatar = localStorage.getItem('user_avatar') || '';
  }

  toggleNotifications(): void {
    this.showNotifications = !this.showNotifications;
    document.body.style.overflow = this.showNotifications ? 'hidden' : '';
  }

  closeNotifications(): void {
    this.showNotifications = false;
    document.body.style.overflow = '';
  }

  toggleUserMenu(): void {
    this.userMenuOpen = !this.userMenuOpen;
  }

  closeUserMenu(): void {
    this.userMenuOpen = false;
  }

  openLogoutModal(): void {
    this.showLogoutModal = true;
    this.closeUserMenu();
    document.body.style.overflow = 'hidden';
  }

  closeLogoutModal(): void {
    this.showLogoutModal = false;
    document.body.style.overflow = '';
  }

  confirmLogout(): void {
    localStorage.removeItem('user_name');
    localStorage.removeItem('user_email');
    localStorage.removeItem('user_avatar');
    this.router.navigate(['/login']);
  }

  navigateToModule(module: { route: string }): void {
    this.router.navigate([module.route]);
  }
}
