import { Component, OnInit } from '@angular/core';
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
export class Notifications implements OnInit {
  notifications: Notification[] = [];
  unreadCount: number = 0;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.notifications = [
      { id: '1', title: 'Stock Baixo', message: 'SSD Kingston 480GB est� com stock baixo (5 unidades)', type: 'warning', read: false, timestamp: new Date(Date.now() - 30 * 60000), link: '/produtos' },
      { id: '2', title: 'Nova Entrada', message: 'Entrada #ENT-2025-005 registrada com sucesso', type: 'success', read: false, timestamp: new Date(Date.now() - 2 * 3600000), link: '/entrada' },
      { id: '3', title: 'Transfer�ncia Conclu�da', message: 'Transfer�ncia #TRF-2025-001 entre armaz�ns conclu�da', type: 'info', read: false, timestamp: new Date(Date.now() - 5 * 3600000), link: '/transferencia' },
      { id: '4', title: 'Produto Esgotado', message: 'Fonte Corsair 550W esgotou no stock', type: 'error', read: false, timestamp: new Date(Date.now() - 24 * 3600000), link: '/produtos' },
      { id: '5', title: 'Relat�rio Pronto', message: 'Relat�rio mensal de vendas est� dispon�vel', type: 'success', read: true, timestamp: new Date(Date.now() - 3 * 86400000), link: '/relatorios' }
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
    const icons: any = { success: 'bi-check-circle-fill', warning: 'bi-exclamation-triangle-fill', error: 'bi-x-circle-fill', info: 'bi-info-circle-fill' };
    return icons[type] || 'bi-bell';
  }

  getColor(type: string): string {
    const colors: any = { success: '#10b981', warning: '#f59e0b', error: '#ef4444', info: '#3b82f6' };
    return colors[type] || '#64748b';
  }

  formatTime(date: Date): string {
    const diff = Math.floor((Date.now() - date.getTime()) / 1000);
    if (diff < 60) return 'Agora';
    if (diff < 3600) return Math.floor(diff / 60) + ' min atr�s';
    if (diff < 86400) return Math.floor(diff / 3600) + ' h atr�s';
    return Math.floor(diff / 86400) + ' dias atr�s';
  }
}



