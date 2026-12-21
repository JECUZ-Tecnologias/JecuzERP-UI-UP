import { AfterViewInit, Component, ElementRef, HostListener, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  timestamp: Date;
  link?: string;
}

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notifications.html',
  styleUrls: ['./notifications.scss']
})
export class Notifications implements OnInit, AfterViewInit {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  notifications: Notification[] = [];
  unreadCount: number = 0;

  constructor(private router: Router) {}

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
    this.load();
  }

  load(): void {
    this.notifications = [
      { id: '1', title: 'Stock Baixo', message: 'SSD Kingston 480GB está com stock baixo (5 unidades)', type: 'warning', read: false, timestamp: new Date(Date.now() - 30 * 60000), link: '/produtos' },
      { id: '2', title: 'Nova Entrada', message: 'Entrada #ENT-2025-005 registrada com sucesso', type: 'success', read: false, timestamp: new Date(Date.now() - 2 * 3600000), link: '/entrada' },
      { id: '3', title: 'Transferência Concluída', message: 'Transferência #TRF-2025-001 entre armazéns concluída', type: 'info', read: false, timestamp: new Date(Date.now() - 5 * 3600000), link: '/transferencia' },
      { id: '4', title: 'Produto Esgotado', message: 'Fonte Corsair 550W esgotou no stock', type: 'error', read: false, timestamp: new Date(Date.now() - 24 * 3600000), link: '/produtos' },
      { id: '5', title: 'Relatório Pronto', message: 'Relatório mensal de vendas está disponível', type: 'success', read: true, timestamp: new Date(Date.now() - 3 * 86400000), link: '/relatorios' }
    ];
    this.updateCount();
  }

  updateCount(): void {
    this.unreadCount = this.notifications.filter(n => !n.read).length;
  }

  handleClick(n: Notification): void {
    n.read = true;
    this.updateCount();
    if (n.link) this.router.navigate([n.link]);
  }

  markRead(n: Notification): void {
    n.read = true;
    this.updateCount();
  }

  remove(n: Notification): void {
    this.notifications = this.notifications.filter(x => x.id !== n.id);
    this.updateCount();
  }

  clearAll(): void {
    this.notifications = [];
    this.updateCount();
  }

  getIcon(type: string): string {
    const icons: any = { success: 'bi bi-check-circle-fill', warning: 'bi bi-exclamation-triangle-fill', error: 'bi bi-x-circle-fill', info: 'bi bi-info-circle-fill' };
    return icons[type] || 'bi bi-bell';
  }

  getColor(type: string): string {
    const colors: any = { success: '#0e7490', warning: '#d97706', error: '#dc2626', info: '#1f7ab8' };
    return colors[type] || '#5b6f87';
  }

  formatTime(date: Date): string {
    const diff = Math.floor((Date.now() - date.getTime()) / 1000);
    if (diff < 60) return 'Agora';
    if (diff < 3600) return Math.floor(diff / 60) + ' min atrás';
    if (diff < 86400) return Math.floor(diff / 3600) + ' h atrás';
    return Math.floor(diff / 86400) + ' dias atrás';
  }
}