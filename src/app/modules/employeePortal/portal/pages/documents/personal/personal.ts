import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DocumentService } from '../../../../core/services/document.service';
import { DocumentItem } from '../../../../core/models/document.model';

@Component({
  selector: 'app-documents-personal',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './personal.html',
  styleUrls: ['./personal.scss']
})
export class DocumentsPersonal implements OnInit {
  documents: DocumentItem[] = [];
  filtered: DocumentItem[] = [];
  loading = true;
  activeFilter: 'all' | 'valid' | 'expiring' | 'expired' = 'all';
  toast: { type: 'success' | 'error'; message: string } | null = null;
  private toastTimer: any = null;

  constructor(private service: DocumentService) { }

  ngOnInit(): void {
    this.service.getMyDocuments().subscribe({
      next: (list) => {
        this.documents = (list || []).filter(d => d.category === 'personal' || d.category === 'contract');
        this.applyFilter();
        this.loading = false;
      },
      error: () => {
        this.documents = [];
        this.filtered = [];
        this.loading = false;
      }
    });
  }

  setFilter(f: typeof this.activeFilter): void {
    this.activeFilter = f;
    this.applyFilter();
  }

  applyFilter(): void {
    switch (this.activeFilter) {
      case 'valid':
        this.filtered = this.documents.filter(d => !this.isExpiring(d) && !this.isExpired(d));
        break;
      case 'expiring':
        this.filtered = this.documents.filter(d => this.isExpiring(d));
        break;
      case 'expired':
        this.filtered = this.documents.filter(d => this.isExpired(d));
        break;
      default:
        this.filtered = [...this.documents];
    }
  }

  countByFilter(f: string): number {
    if (f === 'valid')    return this.documents.filter(d => !this.isExpiring(d) && !this.isExpired(d)).length;
    if (f === 'expiring') return this.documents.filter(d => this.isExpiring(d)).length;
    if (f === 'expired')  return this.documents.filter(d => this.isExpired(d)).length;
    return this.documents.length;
  }

  get validCount(): number { return this.countByFilter('valid'); }
  get expiringCount(): number { return this.countByFilter('expiring'); }
  get expiredCount(): number { return this.countByFilter('expired'); }

  download(d: DocumentItem): void {
    this.service.downloadDocument(d.id).subscribe(res =>
      this.showToast(res.success ? 'success' : 'error', res.message)
    );
  }

  formatDate(d: Date | undefined): string {
    if (!d) return '—';
    return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'long', year: 'numeric' });
  }
  formatSize(bytes: number): string {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(0) + ' KB';
    return (bytes / 1024 / 1024).toFixed(1) + ' MB';
  }

  isExpiring(d: DocumentItem): boolean {
    if (!d.expiresAt) return false;
    const days = Math.ceil((new Date(d.expiresAt).getTime() - Date.now()) / 86400000);
    return days > 0 && days < 90;
  }
  isExpired(d: DocumentItem): boolean {
    return !!d.expiresAt && new Date(d.expiresAt) < new Date();
  }
  getDaysUntilExpiry(d: DocumentItem): number {
    if (!d.expiresAt) return 0;
    return Math.ceil((new Date(d.expiresAt).getTime() - Date.now()) / 86400000);
  }
  getValidityPercent(d: DocumentItem): number {
    if (!d.expiresAt || !d.issuedAt) return 100;
    const issued = new Date(d.issuedAt).getTime();
    const expires = new Date(d.expiresAt).getTime();
    const now = Date.now();
    if (now >= expires) return 0;
    if (now <= issued) return 100;
    return Math.round(((expires - now) / (expires - issued)) * 100);
  }
  getValidityColor(d: DocumentItem): string {
    if (this.isExpired(d)) return '#dc2626';
    if (this.isExpiring(d)) return '#ea580c';
    return '#16a34a';
  }

  getDocIcon(name: string): string {
    const n = name.toLowerCase();
    if (n.includes('bilhete') || n.includes('bi')) return 'fa-id-card';
    if (n.includes('passaporte')) return 'fa-passport';
    if (n.includes('nif') || n.includes('fiscal')) return 'fa-file-invoice-dollar';
    if (n.includes('carta') || n.includes('condução')) return 'fa-id-badge';
    if (n.includes('atestado') || n.includes('médic')) return 'fa-heartbeat';
    if (n.includes('contrato')) return 'fa-file-contract';
    return 'fa-file-alt';
  }
  getDocColor(name: string): string {
    const n = name.toLowerCase();
    if (n.includes('bilhete') || n.includes('bi')) return '#0b3ba3';
    if (n.includes('passaporte')) return '#7c3aed';
    if (n.includes('nif') || n.includes('fiscal')) return '#16a34a';
    if (n.includes('carta') || n.includes('condução')) return '#ea580c';
    if (n.includes('atestado') || n.includes('médic')) return '#dc2626';
    if (n.includes('contrato')) return '#0891b2';
    return '#64748b';
  }

  private showToast(type: 'success' | 'error', message: string): void {
    this.toast = { type, message };
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toast = null, 4000);
  }
}