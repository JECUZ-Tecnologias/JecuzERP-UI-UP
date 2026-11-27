import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CommunicationService } from '../../../../core/services/communication.service';
import { ClassifiedAd, AdCategory } from '../../../../core/models/communication.model';

@Component({
  selector: 'app-communication-ads',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './ads.html',
  styleUrls: ['./ads.scss']
})
export class CommunicationAds implements OnInit {
  ads: ClassifiedAd[] = [];
  filtered: ClassifiedAd[] = [];
  loading = true;
  searchTerm = '';
  activeFilter: 'all' | AdCategory = 'all';
  viewMode: 'grid' | 'list' = 'grid';
  selectedAd: ClassifiedAd | null = null;
  toast: { type: 'success' | 'error'; message: string } | null = null;
  private toastTimer: any = null;

  categories: { key: 'all' | AdCategory; label: string; icon: string; color: string }[] = [
    { key: 'all',         label: 'Todos',       icon: 'fa-th-large',      color: '#0b3ba3' },
    { key: 'real-estate', label: 'Imóveis',     icon: 'fa-home',          color: '#0b3ba3' },
    { key: 'car',         label: 'Automóveis',  icon: 'fa-car',           color: '#dc2626' },
    { key: 'service',     label: 'Serviços',    icon: 'fa-briefcase',     color: '#16a34a' },
    { key: 'product',     label: 'Produtos',    icon: 'fa-box',           color: '#ea580c' },
    { key: 'job',         label: 'Empregos',    icon: 'fa-user-tie',      color: '#7c3aed' },
    { key: 'other',       label: 'Outros',      icon: 'fa-ellipsis-h',    color: '#64748b' }
  ];

  constructor(private service: CommunicationService) { }

  ngOnInit(): void {
    this.service.getAds().subscribe(list => {
      this.ads = list;
      this.applyFilter();
      this.loading = false;
    });
  }

  setFilter(f: 'all' | AdCategory): void { this.activeFilter = f; this.applyFilter(); }
  setView(v: 'grid' | 'list'): void { this.viewMode = v; }
  onSearch(): void { this.applyFilter(); }

  applyFilter(): void {
    let list = [...this.ads];
    if (this.activeFilter !== 'all') list = list.filter(a => a.category === this.activeFilter);
    if (this.searchTerm.trim()) {
      const t = this.searchTerm.toLowerCase();
      list = list.filter(a =>
        a.title.toLowerCase().includes(t) ||
        a.description.toLowerCase().includes(t) ||
        a.location.toLowerCase().includes(t) ||
        a.postedBy.toLowerCase().includes(t)
      );
    }
    this.filtered = list;
  }

  countByCategory(c: AdCategory): number { return this.ads.filter(a => a.category === c).length; }

  openAd(a: ClassifiedAd): void { this.selectedAd = a; }
  closeAd(): void { this.selectedAd = null; }

  contact(a: ClassifiedAd, method: 'email' | 'phone', ev?: Event): void {
    if (ev) ev.stopPropagation();
    if (method === 'email' && a.contactEmail) {
      window.location.href = 'mailto:' + a.contactEmail + '?subject=Interesse no anúncio: ' + a.title;
    } else if (method === 'phone' && a.contactPhone) {
      this.showToast('success', 'A ligar para ' + a.contactPhone + '...');
    }
  }

  formatDate(d: Date): string {
    const date = new Date(d);
    const now = new Date();
    const diffH = Math.floor((now.getTime() - date.getTime()) / 3600000);
    if (diffH < 1) return 'agora mesmo';
    if (diffH < 24) return `há ${diffH}h`;
    const diffD = Math.floor(diffH / 24);
    if (diffD === 1) return 'ontem';
    if (diffD < 7) return `há ${diffD} dias`;
    return date.toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  getDaysUntilExpiry(d?: Date): number {
    if (!d) return 999;
    return Math.ceil((new Date(d).getTime() - Date.now()) / 86400000);
  }

  getCategoryLabel(c: string): string {
    const m: any = { 'real-estate': 'Imóvel', car: 'Automóvel', service: 'Serviço', product: 'Produto', job: 'Emprego', other: 'Outro' };
    return m[c] || c;
  }
  getCategoryIcon(c: string): string {
    const m: any = { 'real-estate': 'fa-home', car: 'fa-car', service: 'fa-briefcase', product: 'fa-box', job: 'fa-user-tie', other: 'fa-ellipsis-h' };
    return m[c] || 'fa-tag';
  }
  getCategoryColor(c: string): string {
    const found = this.categories.find(x => x.key === c);
    return found?.color || '#64748b';
  }

  private showToast(type: 'success' | 'error', message: string): void {
    this.toast = { type, message };
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toast = null, 3500);
  }
}