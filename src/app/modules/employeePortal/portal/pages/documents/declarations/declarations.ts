import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { DocumentService } from '../../../../core/services/document.service';
import { Declaration, DeclarationStatus } from '../../../../core/models/document.model';

@Component({
  selector: 'app-documents-declarations',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './declarations.html',
  styleUrls: ['./declarations.scss']
})
export class DocumentsDeclarations implements OnInit {
  declarations: Declaration[] = [];
  available: Declaration[] = [];
  requested: Declaration[] = [];
  history: Declaration[] = [];
  loading = true;
  activeTab: 'available' | 'requested' | 'history' = 'available';
  toast: { type: 'success' | 'error'; message: string } | null = null;
  private toastTimer: any = null;

  // Modal de pedido
  requestModalOpen = false;
  selectedDeclaration: Declaration | null = null;
  requestPurpose = '';
  submitting = false;

  purposes: string[] = [
    'Apresentação bancária',
    'Candidatura a crédito habitação',
    'Candidatura a crédito automóvel',
    'Entrega de IRS',
    'Comprovação para Segurança Social',
    'Apresentação a entidade pública',
    'Candidatura a novo emprego',
    'Outro'
  ];

  constructor(private service: DocumentService) { }

  ngOnInit(): void {
    this.service.getDeclarations().subscribe(d => {
      this.declarations = d;
      this.available = d.filter(x => x.status === 'available');
      this.requested = d.filter(x => x.status === 'requested');
      this.history = d.filter(x => x.status === 'issued' || x.status === 'expired');
      this.loading = false;
    });
  }

  setTab(t: 'available' | 'requested' | 'history'): void { this.activeTab = t; }

  get currentTabList(): Declaration[] {
    return this.activeTab === 'available' ? this.available
      : this.activeTab === 'requested' ? this.requested
      : this.history;
  }

  openRequest(d: Declaration): void {
    this.selectedDeclaration = d;
    this.requestPurpose = '';
    this.requestModalOpen = true;
  }

  closeRequest(): void {
    this.requestModalOpen = false;
    this.selectedDeclaration = null;
    this.requestPurpose = '';
  }

  submitRequest(): void {
    if (!this.selectedDeclaration || !this.requestPurpose) {
      this.showToast('error', 'Selecione a finalidade.');
      return;
    }
    this.submitting = true;
    this.service.requestDeclaration(this.selectedDeclaration.type, this.requestPurpose).subscribe(res => {
      this.submitting = false;
      if (res.success) {
        this.showToast('success', 'Declaração solicitada! Ref: ' + res.reference);
        this.closeRequest();
        // recarregar
        this.service.getDeclarations().subscribe(d => {
          this.declarations = d;
          this.available = d.filter(x => x.status === 'available');
          this.requested = d.filter(x => x.status === 'requested');
          this.history = d.filter(x => x.status === 'issued' || x.status === 'expired');
        });
      }
    });
  }

  download(d: Declaration): void {
    this.showToast('success', 'Download iniciado: ' + d.title);
  }

  formatDate(d: Date | undefined): string {
    if (!d) return '—';
    return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' });
  }
  getStatusLabel(s: string): string {
    const m: any = { available: 'Disponível', requested: 'Em processamento', issued: 'Emitida', expired: 'Expirada' };
    return m[s] || s;
  }
  getStatusIcon(s: string): string {
    const m: any = { available: 'fa-check-circle', requested: 'fa-clock', issued: 'fa-file-signature', expired: 'fa-times-circle' };
    return m[s] || 'fa-circle';
  }
  getTypeIcon(t: string): string {
    const m: any = { employment: 'fa-briefcase', income: 'fa-money-bill-wave', salary: 'fa-euro-sign', 'social-security': 'fa-shield-alt', 'no-debt': 'fa-check-double' };
    return m[t] || 'fa-file-signature';
  }
  getDaysUntilExpiry(d: Declaration): number {
    if (!d.validUntil) return 0;
    return Math.ceil((new Date(d.validUntil).getTime() - Date.now()) / 86400000);
  }

  private showToast(type: 'success' | 'error', message: string): void {
    this.toast = { type, message };
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toast = null, 4000);
  }
}