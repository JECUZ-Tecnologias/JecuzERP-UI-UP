import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { DocumentService } from '../../../core/services/document.service';
import { DocumentItem, DocumentsSummary, DocumentCategory } from '../../../core/models/document.model';

@Component({
  selector: 'app-documents',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './documents.html',
  styleUrls: ['./documents.scss']
})
export class Documents implements OnInit {
  documents: DocumentItem[] = [];
  filtered: DocumentItem[] = [];
  summary!: DocumentsSummary;
  loading = true;
  viewMode: 'grid' | 'list' = 'grid';
  activeCategory: 'all' | DocumentCategory = 'all';
  searchTerm = '';
  toast: { type: 'success' | 'error'; message: string } | null = null;
  private toastTimer: any = null;

  categories: { key: 'all' | DocumentCategory; label: string; icon: string }[] = [
    { key: 'all',         label: 'Todos',        icon: 'fa-th-large' },
    { key: 'contract',    label: 'Contratos',    icon: 'fa-file-contract' },
    { key: 'personal',    label: 'Pessoais',     icon: 'fa-id-card' },
    { key: 'declaration', label: 'Declarações',  icon: 'fa-file-signature' },
    { key: 'certificate', label: 'Certificados', icon: 'fa-certificate' },
    { key: 'payslip',     label: 'Recibos',      icon: 'fa-receipt' },
    { key: 'policy',      label: 'Políticas',    icon: 'fa-shield-alt' },
    { key: 'regulation',  label: 'Regulamentos', icon: 'fa-book' }
  ];

  constructor(private service: DocumentService) { }

  ngOnInit(): void {
    this.service.getSummary().subscribe(s => this.summary = s);
    this.service.getMyDocuments().subscribe(d => {
      this.documents = d;
      this.applyFilter();
      this.loading = false;
    });
  }

  setView(v: 'grid' | 'list'): void { this.viewMode = v; }
  setCategory(c: 'all' | DocumentCategory): void { this.activeCategory = c; this.applyFilter(); }
  onSearch(): void { this.applyFilter(); }

  applyFilter(): void {
    let list = [...this.documents];
    if (this.activeCategory !== 'all') list = list.filter(d => d.category === this.activeCategory);
    if (this.searchTerm.trim()) {
      const t = this.searchTerm.toLowerCase();
      list = list.filter(d => d.name.toLowerCase().includes(t) || d.description.toLowerCase().includes(t));
    }
    this.filtered = list;
  }

  countByCategory(c: DocumentCategory): number { return this.documents.filter(d => d.category === c).length; }

  download(d: DocumentItem): void {
    this.service.downloadDocument(d.id).subscribe(res => this.showToast(res.success ? 'success' : 'error', res.message));
  }

  sign(d: DocumentItem): void {
    if (!confirm('Assinar digitalmente o documento "' + d.name + '"?')) return;
    this.service.signDocument(d.id).subscribe(res => {
      if (res.success) {
        d.signed = true;
        this.showToast('success', res.message);
      }
    });
  }

  formatCurrency(): void { /* placeholder */ }
  formatDate(d: Date | undefined): string {
    if (!d) return '—';
    return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' });
  }
  formatSize(bytes: number): string {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(0) + ' KB';
    return (bytes / 1024 / 1024).toFixed(1) + ' MB';
  }
  getFormatIcon(f: string): string {
    const m: any = { pdf: 'fa-file-pdf', jpg: 'fa-file-image', png: 'fa-file-image', docx: 'fa-file-word' };
    return m[f] || 'fa-file';
  }
  getFormatColor(f: string): string {
    const m: any = { pdf: '#dc2626', jpg: '#7c3aed', png: '#7c3aed', docx: '#0b3ba3' };
    return m[f] || '#64748b';
  }
  getCategoryLabel(c: string): string {
    const m: any = { personal: 'Pessoal', contract: 'Contrato', declaration: 'Declaração', certificate: 'Certificado', policy: 'Política', regulation: 'Regulamento', payslip: 'Recibo', tax: 'Fiscal', other: 'Outro' };
    return m[c] || c;
  }
  getCategoryIcon(c: string): string {
    const m: any = { personal: 'fa-id-card', contract: 'fa-file-contract', declaration: 'fa-file-signature', certificate: 'fa-certificate', policy: 'fa-shield-alt', regulation: 'fa-book', payslip: 'fa-receipt', tax: 'fa-landmark', other: 'fa-file' };
    return m[c] || 'fa-file';
  }
  getStatusLabel(s: string): string {
    const m: any = { available: 'Disponível', pending: 'Pendente', expired: 'Expirado', archived: 'Arquivado' };
    return m[s] || s;
  }
  getStatusIcon(s: string): string {
    const m: any = { available: 'fa-check-circle', pending: 'fa-clock', expired: 'fa-times-circle', archived: 'fa-archive' };
    return m[s] || 'fa-circle';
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

  private showToast(type: 'success' | 'error', message: string): void {
    this.toast = { type, message };
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toast = null, 4000);
  }
}