import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DocumentService } from '../../../../core/services/document.service';
import { Certificate, CertificateCategory } from '../../../../core/models/document.model';

@Component({
  selector: 'app-documents-certificates',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './certificates.html',
  styleUrls: ['./certificates.scss']
})
export class DocumentsCertificates implements OnInit {
  certificates: Certificate[] = [];
  filtered: Certificate[] = [];
  loading = true;
  viewMode: 'grid' | 'list' = 'grid';
  activeCategory: 'all' | CertificateCategory = 'all';
  selectedCertificate: Certificate | null = null;
  toast: { type: 'success' | 'error'; message: string } | null = null;
  private toastTimer: any = null;

  categories: { key: 'all' | CertificateCategory; label: string; icon: string }[] = [
    { key: 'all',         label: 'Todos',         icon: 'fa-th-large' },
    { key: 'training',    label: 'Formação',      icon: 'fa-graduation-cap' },
    { key: 'professional', label: 'Profissional', icon: 'fa-briefcase' },
    { key: 'academic',    label: 'Académico',     icon: 'fa-university' },
    { key: 'language',    label: 'Idiomas',       icon: 'fa-language' },
    { key: 'compliance',  label: 'Compliance',    icon: 'fa-shield-alt' }
  ];

  constructor(private service: DocumentService) { }

  ngOnInit(): void {
    this.service.getCertificates().subscribe(c => {
      this.certificates = c;
      this.applyFilter();
      this.loading = false;
    });
  }

  setView(v: 'grid' | 'list'): void { this.viewMode = v; }
  setCategory(c: 'all' | CertificateCategory): void { this.activeCategory = c; this.applyFilter(); }
  applyFilter(): void { this.filtered = this.activeCategory === 'all' ? this.certificates : this.certificates.filter(c => c.category === this.activeCategory); }
  countByCategory(c: CertificateCategory): number { return this.certificates.filter(x => x.category === c).length; }

  get totalHours(): number { return this.certificates.reduce((s, c) => s + (c.hours || 0), 0); }
  get avgScore(): number {
    const withScore = this.certificates.filter(c => c.score);
    if (!withScore.length) return 0;
    return Math.round(withScore.reduce((s, c) => s + (c.score || 0), 0) / withScore.length);
  }
  get validCount(): number { return this.certificates.filter(c => c.status === 'valid').length; }

  openCertificate(c: Certificate): void { this.selectedCertificate = c; }
  closeCertificate(): void { this.selectedCertificate = null; }

  download(c: Certificate, ev?: Event): void {
    if (ev) ev.stopPropagation();
    this.service.downloadCertificate(c.id).subscribe(res => this.showToast(res.success ? 'success' : 'error', res.message));
  }

  formatDate(d: Date | undefined): string {
    if (!d) return '—';
    return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' });
  }
  getDaysUntilExpiry(c: Certificate): number {
    if (!c.expiresAt) return 999;
    return Math.ceil((new Date(c.expiresAt).getTime() - Date.now()) / 86400000);
  }
  getStatusLabel(s: string): string {
    const m: any = { valid: 'Válido', expiring: 'A expirar', expired: 'Expirado' };
    return m[s] || s;
  }
  getStatusIcon(s: string): string {
    const m: any = { valid: 'fa-check-circle', expiring: 'fa-exclamation-triangle', expired: 'fa-times-circle' };
    return m[s] || 'fa-circle';
  }
  getCategoryLabel(c: string): string {
    const m: any = { training: 'Formação', professional: 'Profissional', academic: 'Académico', language: 'Idioma', compliance: 'Compliance' };
    return m[c] || c;
  }
  getCategoryIcon(c: string): string {
    const m: any = { training: 'fa-graduation-cap', professional: 'fa-briefcase', academic: 'fa-university', language: 'fa-language', compliance: 'fa-shield-alt' };
    return m[c] || 'fa-certificate';
  }
  getScoreColor(s: number): string {
    if (s >= 90) return '#16a34a';
    if (s >= 75) return '#0b3ba3';
    if (s >= 60) return '#ea580c';
    return '#dc2626';
  }

  private showToast(type: 'success' | 'error', message: string): void {
    this.toast = { type, message };
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toast = null, 4000);
  }
}