import { AfterViewInit, Component, ElementRef, HostListener, OnInit, Renderer2, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslatePipe } from '../../pipes/translate-pipe';
import { SupplierService } from '../../core/services/supplier.service';
import { SupplierRatingService } from '../../core/services/supplier-rating.service';
import { SupplierDocumentService } from '../../core/services/supplier-document.service';
import { CustomerCreditAccountService } from '../../core/services/customer-credit-account.service';
import { StockNotificationService } from '../../core/services/stock-notification.service';
import { SupplierModel, SupplierRequest } from '../../core/models/supplier.model';
import { SupplierRatingModel, SupplierRatingRequest } from '../../core/models/supplier-rating.model';
import { SupplierDocumentModel, SupplierDocumentRequest } from '../../core/models/supplier-document.model';
import {
  CustomerCreditAccountModel,
  CustomerCreditAccountRequest,
} from '../../core/models/customer-credit-account.model';

interface Client {
  id: string;
  name: string;
  document: string;
  email: string;
  phone: string;
  city: string;
  type: string;
  status: string;
}

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslatePipe],
  templateUrl: './clients.html',
  styleUrls: ['./clients.scss'],
})
export class Clients implements OnInit, AfterViewInit {
  private readonly supplierService = inject(SupplierService);
  private readonly ratingService = inject(SupplierRatingService);
  private readonly documentService = inject(SupplierDocumentService);
  private readonly creditService = inject(CustomerCreditAccountService);
  private readonly notification = inject(StockNotificationService);
  private readonly renderer = inject(Renderer2);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  activeTab: 'clients' | 'suppliers' = 'suppliers';
  isLoading = false;

  // ---------------------------------------------------------------------------
  // SUPPLIERS STATE
  // ---------------------------------------------------------------------------
  suppliers: SupplierModel[] = [];
  filteredSuppliers: SupplierModel[] = [];
  supplierSearchTerm = '';
  supplierStatusFilter: 'all' | 'active' | 'inactive' = 'all';
  supplierHomologatedFilter: 'all' | 'homologated' | 'pending' = 'all';

  supplierCurrentPage = 0;
  supplierPageSize = 10;
  supplierTotalPages = 0;
  supplierTotalElements = 0;

  totalSuppliers = 0;
  activeSuppliers = 0;
  homologatedSuppliers = 0;
  avgIqfScore = 0;

  showSupplierModal = false;
  isEditingSupplier = false;
  currentSupplier: SupplierRequest = this.getEmptySupplier();

  // Ratings
  showRatingModal = false;
  selectedSupplierForRating?: SupplierModel;
  currentRating: SupplierRatingRequest = this.getEmptyRating();
  supplierRatings: SupplierRatingModel[] = [];

  // Documents
  showDocumentModal = false;
  selectedSupplierForDoc?: SupplierModel;
  currentDoc: SupplierDocumentRequest = this.getEmptyDoc();
  supplierDocuments: SupplierDocumentModel[] = [];

  // ---------------------------------------------------------------------------
  // CLIENTS & CUSTOMER CREDIT
  // ---------------------------------------------------------------------------
  clients: Client[] = [];
  filteredClients: Client[] = [];
  clientSearchTerm = '';
  totalClients = 0;
  activeClients = 0;
  showClientModal = false;
  isEditingClient = false;
  currentClient: Client = this.getEmptyClient();

  // Customer Credit Account
  showCreditModal = false;
  selectedClientForCredit?: Client;
  currentCredit: CustomerCreditAccountRequest = this.getEmptyCredit();
  creditAccounts: CustomerCreditAccountModel[] = [];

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
    this.initClientsMock();
    this.loadSuppliers();
    this.loadCreditAccounts();
  }

  // ---------------------------------------------------------------------------
  // FORNECEDORES (Backend Integration)
  // ---------------------------------------------------------------------------
  loadSuppliers(): void {
    this.isLoading = true;
    const params: Record<string, any> = {
      page: this.supplierCurrentPage,
      size: this.supplierPageSize,
    };

    if (this.supplierSearchTerm?.trim()) {
      params['supplierName'] = this.supplierSearchTerm.trim();
    }
    if (this.supplierStatusFilter !== 'all') {
      params['isActive'] = this.supplierStatusFilter === 'active';
    }

    this.supplierService.load(params).subscribe({
      next: (res) => {
        const suppliers = res.content || [];
        this.suppliers = suppliers.length > 0 ? suppliers : [this.getMockSupplier()];
        this.supplierTotalPages = suppliers.length > 0 ? res.totalPages || 0 : 1;
        this.supplierTotalElements = suppliers.length > 0 ? res.totalElements || 0 : 1;
        this.applySupplierFilters();
        this.updateSupplierKPIs();
        this.isLoading = false;
      },
      error: (err) => {
        this.isLoading = false;
        this.notification.error(err, 'Não foi possível carregar fornecedores do backend.');
      },
    });
  }

  private getMockSupplier(): SupplierModel {
    return {
      id: 1,
      supplierName: 'Helton e Lucas Limited',
      contact: 'Contacto',
      phone: '+244 929 419 140',
      email: 'fornecedor.demo@example.com',
      taxNumber: '59098394',
      address: 'Camama, Luanda, Angola',
      isActive: true,
      isHomologated: false,
      iqfScore: 0,
      paymentTermDays: 30,
    };
  }

  applySupplierFilters(): void {
    let list = [...this.suppliers];

    if (this.supplierSearchTerm?.trim()) {
      const term = this.supplierSearchTerm.toLowerCase().trim();
      list = list.filter(
        (s) =>
          (s.supplierName && s.supplierName.toLowerCase().includes(term)) ||
          (s.taxNumber && s.taxNumber.toLowerCase().includes(term)) ||
          (s.email && s.email.toLowerCase().includes(term)) ||
          (s.contact && s.contact.toLowerCase().includes(term)) ||
          (s.phone && s.phone.toLowerCase().includes(term))
      );
    }

    if (this.supplierStatusFilter !== 'all') {
      const isActive = this.supplierStatusFilter === 'active';
      list = list.filter((s) => s.isActive === isActive);
    }

    if (this.supplierHomologatedFilter !== 'all') {
      const isHom = this.supplierHomologatedFilter === 'homologated';
      list = list.filter((s) => !!s.isHomologated === isHom);
    }

    this.filteredSuppliers = list;
  }

  resetSupplierFilters(): void {
    this.supplierSearchTerm = '';
    this.supplierStatusFilter = 'all';
    this.supplierHomologatedFilter = 'all';
    this.supplierCurrentPage = 0;
    this.loadSuppliers();
  }

  updateSupplierKPIs(): void {
    this.totalSuppliers = this.supplierTotalElements || this.suppliers.length;
    this.activeSuppliers = this.suppliers.filter((s) => s.isActive).length;
    this.homologatedSuppliers = this.suppliers.filter((s) => s.isHomologated).length;

    const scores = this.suppliers
      .map((s) => s.iqfScore)
      .filter((v): v is number => typeof v === 'number' && v > 0);
    this.avgIqfScore = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
  }

  getEmptySupplier(): SupplierRequest {
    return {
      supplierName: '',
      contact: '',
      phone: '',
      email: '',
      taxNumber: '',
      address: '',
      isActive: true,
      isHomologated: false,
      homologationDate: null,
      iqfScore: 0,
      iqfLastCalculation: null,
      paymentTermDays: 30,
      bankIban: '',
      bankSwift: '',
    };
  }

  openSupplierModal(s?: SupplierModel): void {
    this.isEditingSupplier = !!s;
    this.currentSupplier = s ? { ...s } : this.getEmptySupplier();
    this.showSupplierModal = true;
    this.renderer.addClass(document.body, 'scroll-lock');
  }

  closeSupplierModal(): void {
    this.showSupplierModal = false;
    this.renderer.removeClass(document.body, 'scroll-lock');
  }

  saveSupplier(): void {
    if (!this.currentSupplier.supplierName?.trim()) {
      this.notification.error('O nome do fornecedor é obrigatório.');
      return;
    }

    this.isLoading = true;
    this.supplierService.save(this.currentSupplier).subscribe({
      next: () => {
        this.notification.success(
          this.isEditingSupplier ? 'Fornecedor atualizado com sucesso!' : 'Fornecedor cadastrado com sucesso!'
        );
        this.closeSupplierModal();
        this.loadSuppliers();
      },
      error: (err) => {
        this.isLoading = false;
        this.notification.error(err, 'Erro ao salvar fornecedor.');
      },
    });
  }

  deleteSupplier(s: SupplierModel): void {
    if (!s.id) return;
    if (confirm(`Deseja realmente remover o fornecedor "${s.supplierName}"?`)) {
      this.isLoading = true;
      this.supplierService.delete(s.id).subscribe({
        next: () => {
          this.notification.success('Fornecedor removido com sucesso!');
          this.loadSuppliers();
        },
        error: (err) => {
          this.isLoading = false;
          this.notification.error(err, 'Não foi possível remover o fornecedor.');
        },
      });
    }
  }

  toggleSupplierStatus(s: SupplierModel, event: Event): void {
    event.stopPropagation();
    if (!s.id) return;
    const newStatus = !s.isActive;
    this.supplierService.save({ ...s, isActive: newStatus }).subscribe({
      next: () => {
        s.isActive = newStatus;
        this.updateSupplierKPIs();
        this.notification.success(`Fornecedor ${newStatus ? 'ativado' : 'desativado'} com sucesso!`);
      },
      error: (err) => {
        this.notification.error(err, 'Erro ao alterar status do fornecedor.');
      },
    });
  }

  onSupplierPageChange(delta: number): void {
    const nextPage = this.supplierCurrentPage + delta;
    if (nextPage >= 0 && nextPage < this.supplierTotalPages) {
      this.supplierCurrentPage = nextPage;
      this.loadSuppliers();
    }
  }

  // ---------------------------------------------------------------------------
  // AVALIAÇÕES (Supplier Ratings)
  // ---------------------------------------------------------------------------
  getEmptyRating(): SupplierRatingRequest {
    return {
      supplierId: 1,
      evaluationDate: new Date().toISOString().split('T')[0],
      deliveryPunctualityScore: 5,
      quantityAccuracyScore: 5,
      productQualityScore: 5,
      documentationScore: 5,
      complaintResponseScore: 5,
      notes: '',
      evaluatedBy: 1,
    };
  }

  openRatingModal(s: SupplierModel): void {
    this.selectedSupplierForRating = s;
    this.currentRating = {
      ...this.getEmptyRating(),
      supplierId: s.id!,
    };
    this.ratingService.load({ size: 100 }).subscribe({
      next: (res) => {
        this.supplierRatings = (res.content || []).filter((r) => r.supplierId === s.id);
      },
    });
    this.showRatingModal = true;
    this.renderer.addClass(document.body, 'scroll-lock');
  }

  closeRatingModal(): void {
    this.showRatingModal = false;
    this.renderer.removeClass(document.body, 'scroll-lock');
  }

  saveRating(): void {
    this.ratingService.save(this.currentRating).subscribe({
      next: () => {
        this.notification.success('Avaliação de fornecedor registrada!');
        this.closeRatingModal();
        this.loadSuppliers();
      },
      error: (err) => this.notification.error(err, 'Erro ao registrar avaliação.'),
    });
  }

  // ---------------------------------------------------------------------------
  // DOCUMENTOS (Supplier Documents)
  // ---------------------------------------------------------------------------
  getEmptyDoc(): SupplierDocumentRequest {
    return {
      supplierId: 1,
      documentType: 'CERTIDAO_COMERCIAL',
      documentNumber: '',
      documentUrl: '',
      expiryDate: new Date(Date.now() + 365 * 86400000).toISOString().split('T')[0],
      isValid: true,
      uploadedAt: new Date().toISOString(),
      uploadedBy: 1,
      notes: '',
    };
  }

  openDocumentModal(s: SupplierModel): void {
    this.selectedSupplierForDoc = s;
    this.currentDoc = {
      ...this.getEmptyDoc(),
      supplierId: s.id!,
    };
    this.documentService.load({ size: 100 }).subscribe({
      next: (res) => {
        this.supplierDocuments = (res.content || []).filter((d) => d.supplierId === s.id);
      },
    });
    this.showDocumentModal = true;
    this.renderer.addClass(document.body, 'scroll-lock');
  }

  closeDocumentModal(): void {
    this.showDocumentModal = false;
    this.renderer.removeClass(document.body, 'scroll-lock');
  }

  saveDocument(): void {
    if (!this.currentDoc.documentNumber?.trim() || !this.currentDoc.documentUrl?.trim()) {
      this.notification.error('Preencha o número do documento e URL.');
      return;
    }
    this.documentService.save(this.currentDoc).subscribe({
      next: () => {
        this.notification.success('Documento salvo com sucesso!');
        this.closeDocumentModal();
      },
      error: (err) => this.notification.error(err, 'Erro ao salvar documento.'),
    });
  }

  // ---------------------------------------------------------------------------
  // CLIENTES & CRÉDITO DE CLIENTES
  // ---------------------------------------------------------------------------
  initClientsMock(): void {
    this.clients = [
      { id: '1', name: 'Empresa ABC Ltda', document: '00.000.000/0001-00', email: 'contato@abc.com', phone: '+244 923 456 789', city: 'Luanda', type: 'client', status: 'active' },
      { id: '2', name: 'Tecnologia Luanda Sul', document: '00.000.000/0002-00', email: 'vendas@tls.co.ao', phone: '+244 924 111 222', city: 'Luanda', type: 'client', status: 'active' },
    ];
    this.applyClientFilters();
  }

  getEmptyClient(): Client {
    return { id: '', name: '', document: '', email: '', phone: '', city: '', type: 'client', status: 'active' };
  }

  applyClientFilters(): void {
    let f = [...this.clients];
    if (this.clientSearchTerm) {
      const t = this.clientSearchTerm.toLowerCase();
      f = f.filter((c) => c.name.toLowerCase().includes(t) || c.document.includes(t) || c.email.includes(t));
    }
    this.filteredClients = f;
    this.totalClients = this.clients.length;
    this.activeClients = this.clients.filter((c) => c.status === 'active').length;
  }

  openClientModal(c?: Client): void {
    this.isEditingClient = !!c;
    this.currentClient = c ? { ...c } : this.getEmptyClient();
    this.showClientModal = true;
    this.renderer.addClass(document.body, 'scroll-lock');
  }

  closeClientModal(): void {
    this.showClientModal = false;
    this.renderer.removeClass(document.body, 'scroll-lock');
  }

  saveClient(): void {
    if (!this.currentClient.name?.trim()) {
      this.notification.error('Nome do cliente é obrigatório.');
      return;
    }
    if (this.isEditingClient) {
      const idx = this.clients.findIndex((x) => x.id === this.currentClient.id);
      if (idx !== -1) {
        this.clients[idx] = { ...this.currentClient };
        this.notification.success('Cliente atualizado com sucesso!');
      }
    } else {
      this.currentClient.id = String(this.clients.length + 1);
      this.clients.push({ ...this.currentClient });
      this.notification.success('Cliente adicionado com sucesso!');
    }
    this.applyClientFilters();
    this.closeClientModal();
  }

  deleteClient(c: Client): void {
    if (confirm(`Excluir cliente "${c.name}"?`)) {
      this.clients = this.clients.filter((x) => x.id !== c.id);
      this.applyClientFilters();
      this.notification.success('Cliente removido!');
    }
  }

  // Conta de Crédito de Cliente
  loadCreditAccounts(): void {
    this.creditService.load({ size: 100 }).subscribe({
      next: (res) => (this.creditAccounts = res.content || []),
    });
  }

  getEmptyCredit(): CustomerCreditAccountRequest {
    return {
      customerId: 1,
      creditLimit: 500000,
      currentBalance: 0,
      totalSpent: 0,
      paymentDueDays: 30,
      interestRate: 0,
      isActive: true,
      blockedAt: null,
      blockedReason: '',
    };
  }

  openCreditModal(c: Client): void {
    this.selectedClientForCredit = c;
    const existing = this.creditAccounts.find((x) => String(x.customerId) === c.id);
    this.currentCredit = existing ? { ...existing } : { ...this.getEmptyCredit(), customerId: Number(c.id) || 1 };
    this.showCreditModal = true;
    this.renderer.addClass(document.body, 'scroll-lock');
  }

  closeCreditModal(): void {
    this.showCreditModal = false;
    this.renderer.removeClass(document.body, 'scroll-lock');
  }

  saveCredit(): void {
    this.creditService.save(this.currentCredit).subscribe({
      next: () => {
        this.notification.success('Conta corrente de crédito atualizada!');
        this.closeCreditModal();
        this.loadCreditAccounts();
      },
      error: (err) => this.notification.error(err, 'Erro ao salvar conta de crédito.'),
    });
  }

  formatCurrency(v?: number): string {
    return (v || 0).toLocaleString('pt-AO') + ' Kz';
  }
}