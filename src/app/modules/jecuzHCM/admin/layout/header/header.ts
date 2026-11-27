import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../../../jecuzAuth/auth.service/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.html',
  styleUrls: ['./header.scss'],
})
export class Header implements OnInit {
  /** Estado do sidebar (controlado pelo Layout) */
  @Input() sidebarOpen = false;
  @Output() openMobileSidebar = new EventEmitter<void>();
  @Output() closeMobileSidebar = new EventEmitter<void>();

  // Estados de UI
  showNotifications = false;
  showLogoutModal = false;
  userMenuOpen = false;

  currentUser = {
    name: '',
    email: '',
    avatar: '',
  };

  constructor(
    private router: Router,
    private authService: AuthService,
  ) {}

  ngOnInit(): void {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      document.body.classList.add('dark-theme');
    }

    this.currentUser.name = localStorage.getItem('user_name') || 'Utilizador';
    this.currentUser.email =
      localStorage.getItem('user_email') || 'sem@email.com';
    this.currentUser.avatar = localStorage.getItem('user_avatar') || '';
  }

  /** Toggle do sidebar (abre/fecha) */
  toggleMenu(): void {
    if (this.sidebarOpen) {
      this.closeMobileSidebar.emit();
      this.toggleBodyScroll(false);
    } else {
      this.openMobileSidebar.emit();
      this.toggleBodyScroll(true);
    }
  }

  toggleTheme(): void {
    const isDark = document.body.classList.toggle('dark-theme');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }

  toggleNotifications(): void {
    this.showNotifications = !this.showNotifications;
    this.toggleBodyScroll(this.showNotifications);
  }

  closeNotifications(): void {
    this.showNotifications = false;
    this.toggleBodyScroll(false);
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
    this.toggleBodyScroll(true);
  }

  closeLogoutModal(): void {
    this.showLogoutModal = false;
    this.toggleBodyScroll(false);
  }

  confirmLogout(): void {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }

  today(): string {
    const now = new Date();
    return now.toLocaleDateString('pt-PT', {
      weekday: 'long',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  }

  private toggleBodyScroll(lock: boolean): void {
    document.body.style.overflow = lock ? 'hidden' : '';
  }
}