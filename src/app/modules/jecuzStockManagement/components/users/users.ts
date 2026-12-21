import { AfterViewInit, Component, ElementRef, HostListener, OnInit, Renderer2, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslatePipe } from '../../pipes/translate-pipe';
import { StockNotificationService } from '../../core/services/stock-notification.service';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  status: string;
}

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslatePipe],
  templateUrl: './users.html',
  styleUrls: ['./users.scss'],
})
export class Users implements OnInit, AfterViewInit {
  private readonly notification = inject(StockNotificationService);
  private readonly renderer = inject(Renderer2);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  totalUsers = 0;
  activeUsers = 0;
  users: User[] = [];
  filteredUsers: User[] = [];
  searchTerm = '';
  showModal = false;
  isEditing = false;
  current: User = this.getEmpty();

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
    this.users = [
      { id: '1', name: 'José Machado', email: 'jose@jecuz.com', role: 'Admin', department: 'TI', status: 'active' },
      { id: '2', name: 'Ana Pereira', email: 'ana@jecuz.com', role: 'Operador', department: 'Logística', status: 'active' },
    ];
    this.applyFilters();
  }

  getEmpty(): User {
    return { id: '', name: '', email: '', role: 'Operador', department: 'TI', status: 'active' };
  }

  applyFilters(): void {
    let f = [...this.users];
    if (this.searchTerm) {
      const t = this.searchTerm.toLowerCase();
      f = f.filter((u) => u.name.toLowerCase().includes(t) || u.email.toLowerCase().includes(t));
    }
    this.filteredUsers = f;
    this.updateStats();
  }

  updateStats(): void {
    this.totalUsers = this.users.length;
    this.activeUsers = this.users.filter((u) => u.status === 'active').length;
  }

  resetFilters(): void {
    this.searchTerm = '';
    this.applyFilters();
  }

  openModal(u?: User): void {
    this.isEditing = !!u;
    this.current = u ? { ...u } : this.getEmpty();
    this.showModal = true;
    this.renderer.addClass(document.body, 'scroll-lock');
  }

  closeModal(): void {
    this.showModal = false;
    this.renderer.removeClass(document.body, 'scroll-lock');
  }

  save(): void {
    if (!this.current.name?.trim() || !this.current.email?.trim()) {
      this.notification.error('Preencha o nome e o e-mail do utilizador.');
      return;
    }
    if (this.isEditing) {
      const idx = this.users.findIndex((x) => x.id === this.current.id);
      if (idx !== -1) {
        this.users[idx] = { ...this.current };
        this.notification.success('Utilizador atualizado com sucesso!');
      }
    } else {
      this.current.id = String(this.users.length + 1);
      this.users.push({ ...this.current });
      this.notification.success('Utilizador adicionado com sucesso!');
    }
    this.applyFilters();
    this.closeModal();
  }

  deleteUser(u: User): void {
    if (confirm('Excluir ' + u.name + '?')) {
      this.users = this.users.filter((x) => x.id !== u.id);
      this.applyFilters();
      this.notification.success('Utilizador removido com sucesso!');
    }
  }
}