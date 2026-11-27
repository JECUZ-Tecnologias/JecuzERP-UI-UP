import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrls: ['./header.scss'],
})
export class Header {
  @Output() openMobileSidebar = new EventEmitter<void>();

  showUserMenu = false;
  showLogoutModal = false;

  currentUser = {
    name: 'John Doe',
    role: 'Analista de TI',
    email: 'john.doe@empresa.com',
    avatar: 'https://i.pravatar.cc/60?img=11',
  };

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
    console.log('Sessão terminada');
  }
}
