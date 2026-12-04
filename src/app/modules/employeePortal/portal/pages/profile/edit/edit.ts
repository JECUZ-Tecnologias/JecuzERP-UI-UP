import { Component, OnInit, OnDestroy, AfterViewInit, ElementRef, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

/* =====================================================================
   POLÍTICA DE EDIÇÃO DO PERFIL  (fonte única — ajuste aqui)

   1) direct    → o colaborador edita e guarda sozinho (baixo risco)
   2) request   → o colaborador NÃO altera: submete um PEDIDO DE ALTERAÇÃO,
                  com justificação e documento, que o RH/administrador aprova
   3) admin     → só o administrador altera (o colaborador apenas consulta)

   IMPORTANTE: isto é só a interface. As mesmas regras têm de ser aplicadas
   no backend (o servidor deve recusar alterações diretas a campos 'request'
   e 'admin', mesmo que o pedido HTTP seja feito fora desta página).
   ===================================================================== */

export type EditTab = 'direct' | 'request' | 'protected';
export type ChangeType = 'name' | 'birthDate' | 'gender' | 'nationality' | 'maritalStatus' | 'bank' | 'dependent';
export type RequestStatus = 'pending' | 'approved' | 'rejected' | 'cancelled';

interface Option { value: string; label: string; }

interface RequestField {
  key: string;
  label: string;
  type: 'text' | 'date' | 'select' | 'iban';
  options?: Option[];
  placeholder?: string;
}

interface ChangeTypeDef {
  key: ChangeType;
  label: string;
  description: string;
  icon: string;
  fields: RequestField[];
  document: { required: boolean; label: string };
}

interface ProtectedItem {
  label: string;
  note: string;
  icon: string;
  route?: string;
  value?: string;
}

interface ChangeRequest {
  id: string;
  type: ChangeType;
  typeLabel: string;
  changes: { label: string; from: string; to: string }[];
  justification: string;
  attachmentName: string;
  status: RequestStatus;
  createdAt: Date;
}

interface Toast { type: 'success' | 'error'; message: string; }

const GENDER_OPTIONS: Option[] = [
  { value: 'male', label: 'Masculino' },
  { value: 'female', label: 'Feminino' },
  { value: 'other', label: 'Outro' }
];

const MARITAL_OPTIONS: Option[] = [
  { value: 'Solteiro(a)', label: 'Solteiro(a)' },
  { value: 'Casado(a)', label: 'Casado(a)' },
  { value: 'Divorciado(a)', label: 'Divorciado(a)' },
  { value: 'Viúvo(a)', label: 'Viúvo(a)' },
  { value: 'União de facto', label: 'União de facto' }
];

const RELATIONSHIP_OPTIONS: Option[] = [
  { value: 'filho', label: 'Filho(a)' },
  { value: 'conjuge', label: 'Cônjuge' },
  { value: 'pai-mae', label: 'Pai / Mãe' },
  { value: 'outro', label: 'Outro' }
];

// 2) Alterações que exigem pedido (e documento comprovativo)
export const CHANGE_TYPES: ChangeTypeDef[] = [
  {
    key: 'name', label: 'Nome', icon: 'bi-person-vcard',
    description: 'Correção ou mudança do nome legal',
    fields: [
      { key: 'firstName', label: 'Nome próprio', type: 'text' },
      { key: 'lastName', label: 'Apelidos', type: 'text' }
    ],
    document: { required: true, label: 'Bilhete de identidade ou passaporte' }
  },
  {
    key: 'birthDate', label: 'Data de nascimento', icon: 'bi-calendar-heart',
    description: 'Correção da data de nascimento',
    fields: [{ key: 'birthDate', label: 'Data de nascimento', type: 'date' }],
    document: { required: true, label: 'Bilhete de identidade ou assento de nascimento' }
  },
  {
    key: 'gender', label: 'Género', icon: 'bi-gender-ambiguous',
    description: 'Correção do género registado',
    fields: [{ key: 'gender', label: 'Género', type: 'select', options: GENDER_OPTIONS }],
    document: { required: true, label: 'Bilhete de identidade' }
  },
  {
    key: 'nationality', label: 'Nacionalidade', icon: 'bi-globe2',
    description: 'Alteração da nacionalidade',
    fields: [{ key: 'nationality', label: 'Nacionalidade', type: 'text' }],
    document: { required: true, label: 'Documento que comprove a nacionalidade' }
  },
  {
    key: 'maritalStatus', label: 'Estado civil', icon: 'bi-heart',
    description: 'Casamento, divórcio ou outra mudança',
    fields: [{ key: 'maritalStatus', label: 'Estado civil', type: 'select', options: MARITAL_OPTIONS }],
    document: { required: true, label: 'Certidão de casamento, divórcio ou equivalente' }
  },
  {
    key: 'bank', label: 'Dados bancários', icon: 'bi-bank',
    description: 'Conta para pagamento do salário',
    fields: [
      { key: 'bankName', label: 'Banco', type: 'text' },
      { key: 'holderName', label: 'Titular da conta', type: 'text' },
      { key: 'iban', label: 'IBAN', type: 'iban', placeholder: 'AO06 0000 0000 0000 0000 0000 0' },
      { key: 'accountNumber', label: 'Nº da conta', type: 'text' },
      { key: 'branch', label: 'Agência', type: 'text' },
      { key: 'swift', label: 'SWIFT / BIC', type: 'text' }
    ],
    document: { required: true, label: 'Comprovativo bancário com o IBAN e o titular' }
  },
  {
    key: 'dependent', label: 'Adicionar dependente', icon: 'bi-people',
    description: 'Registo de um novo dependente',
    fields: [
      { key: 'depName', label: 'Nome completo do dependente', type: 'text' },
      { key: 'depRelationship', label: 'Parentesco', type: 'select', options: RELATIONSHIP_OPTIONS },
      { key: 'depBirthDate', label: 'Data de nascimento', type: 'date' }
    ],
    document: { required: true, label: 'Certidão de nascimento ou de casamento' }
  }
];

@Component({
  selector: 'app-profile-edit',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './edit.html',
  styleUrls: ['./edit.scss']
})
export class ProfileEdit implements OnInit, AfterViewInit, OnDestroy {

  activeTab: EditTab = 'direct';
  toast: Toast | null = null;
  private toastTimer: any = null;

  readonly changeTypes = CHANGE_TYPES;

  // ===================================================================
  // Dados atuais (simulados — ligar ao serviço do perfil)
  // ===================================================================
  private readonly personal: Record<string, string> = {
    firstName: 'João',
    lastName: 'Manuel Ferreira',
    birthDate: '1990-05-14',
    gender: 'male',
    nationality: 'Angolana',
    maritalStatus: 'Casado(a)',
    email: 'joao.ferreira@jecuz.com'
  };

  private readonly bank: Record<string, string> = {
    bankName: 'Banco Angolano de Investimentos (BAI)',
    iban: 'AO06 0040 0000 1234 5678 9012 3',
    accountNumber: '0040 0000 1234 5678 9012 3',
    holderName: 'João Manuel Ferreira',
    branch: 'Agência Luanda — Maianga',
    swift: 'BAIPAOLU'
  };

  photoUrl = 'https://randomuser.me/api/portraits/men/32.jpg';

  // ===================================================================
  // 1) Edição direta: fotografia, contacto e endereço
  // ===================================================================
  readonly addressFields: { key: string; label: string; span: number; placeholder?: string }[] = [
    { key: 'street', label: 'Rua', span: 2, placeholder: 'Ex.: Rua Amílcar Cabral' },
    { key: 'number', label: 'Nº', span: 1 },
    { key: 'neighborhood', label: 'Bairro', span: 1 },
    { key: 'city', label: 'Cidade', span: 1 },
    { key: 'province', label: 'Província', span: 1 },
    { key: 'country', label: 'País', span: 1 },
    { key: 'postalCode', label: 'Código postal', span: 1 }
  ];

  private readonly directInitial: Record<string, string> = {
    phone: '+244 923 456 789',
    street: 'Rua Amílcar Cabral',
    number: '125',
    neighborhood: 'Bairro Ingombota',
    city: 'Luanda',
    province: 'Luanda',
    country: 'Angola',
    postalCode: '0000-000'
  };

  baseline: Record<string, string> = { ...this.directInitial };
  draft: Record<string, string> = { ...this.directInitial };

  touched: Record<string, boolean> = {};
  submittedDirect = false;
  savingDirect = false;

  photoFile: File | null = null;
  photoPreview: string | null = null;
  photoError = '';
  photoFailed = false;

  // ===================================================================
  // 2) Pedidos de alteração
  // ===================================================================
  selectedType: ChangeType | null = null;
  requestForm: Record<string, string> = {};
  justification = '';
  attachment: File | null = null;
  attachmentError = '';
  submittedRequest = false;
  sendingRequest = false;

  // TODO: carregar do serviço (pedidos já submetidos pelo colaborador)
  requests: ChangeRequest[] = [];

  // ===================================================================
  // 3) Protegidos: só o administrador altera
  // ===================================================================
  readonly protectedItems: ProtectedItem[] = [
    { label: 'Email corporativo', icon: 'bi-envelope-at', note: 'Conta institucional gerida pela empresa', value: this.personal['email'] },
    { label: 'Número de colaborador', icon: 'bi-person-badge', note: 'Identificador único atribuído pelo RH', route: '/portal/profile/personal' },
    { label: 'Cargo e departamento', icon: 'bi-briefcase', note: 'Definidos pela estrutura organizacional', route: '/portal/profile/professional' },
    { label: 'Contrato, categoria e nível', icon: 'bi-file-earmark-text', note: 'Condições contratuais', route: '/portal/profile/professional' },
    { label: 'Gestor direto e centro de custo', icon: 'bi-diagram-3', note: 'Definidos pela estrutura organizacional', route: '/portal/profile/professional' },
    { label: 'Salário e subsídios', icon: 'bi-cash-stack', note: 'Processados pela folha salarial', route: '/portal/payments/salary' },
    { label: 'Horário e local de trabalho', icon: 'bi-clock', note: 'Atribuídos pelo RH', route: '/portal/attendance/schedules' },
    { label: 'Documentos de identificação', icon: 'bi-person-vcard', note: 'Validados pelo RH com o documento original', route: '/portal/profile/personal' }
  ];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private host: ElementRef<HTMLElement>
  ) { }

  // ===================================================================
  // Ciclo de vida
  // ===================================================================
  ngOnInit(): void {
    // ?tab=direct|request|protected  (e, por compatibilidade: personal|bank|dependent)
    // ?type=name|birthDate|gender|nationality|maritalStatus|bank|dependent
    this.route.queryParamMap.subscribe(params => {
      const tab = params.get('tab');
      const type = params.get('type') as ChangeType | null;

      if (tab === 'personal') this.activeTab = 'direct';
      else if (tab === 'bank') { this.activeTab = 'request'; this.selectType('bank'); }
      else if (tab === 'dependent') { this.activeTab = 'request'; this.selectType('dependent'); }
      else if (tab === 'direct' || tab === 'request' || tab === 'protected') this.activeTab = tab;

      if (type && CHANGE_TYPES.some(t => t.key === type)) {
        this.activeTab = 'request';
        this.selectType(type);
      }
    });
  }

  ngAfterViewInit(): void {
    this.removeShellGutters();
  }

  ngOnDestroy(): void {
    if (this.toastTimer) clearTimeout(this.toastTimer);
    if (this.photoPreview) URL.revokeObjectURL(this.photoPreview);
  }

  // Mede o padding do contentor do layout e anula-o (fundo a 100% da largura e altura)
  @HostListener('window:resize')
  removeShellGutters(): void {
    const host = this.host.nativeElement;
    const sides: [string, string][] = [
      ['top', '--pad-t'],
      ['right', '--pad-r'],
      ['bottom', '--pad-b'],
      ['left', '--pad-l']
    ];

    for (const [side, prop] of sides) {
      let el = host.parentElement;
      let value = 0;
      while (el && el !== document.body) {
        const v = parseFloat(getComputedStyle(el).getPropertyValue(`padding-${side}`)) || 0;
        if (v > 0) {
          value = v;
          break;
        }
        el = el.parentElement;
      }
      host.style.setProperty(prop, `${value}px`);
    }
  }

  setTab(tab: EditTab): void {
    this.activeTab = tab;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab, type: null },
      queryParamsHandling: 'merge',
      replaceUrl: true
    });
  }

  // ===================================================================
  // Identidade (iniciais de fallback para a foto)
  // ===================================================================
  get initials(): string {
    return `${this.personal['firstName']} ${this.personal['lastName']}`
      .split(' ')
      .filter(Boolean)
      .map(p => p.charAt(0))
      .slice(0, 2)
      .join('')
      .toUpperCase();
  }

  get fullName(): string {
    return `${this.personal['firstName']} ${this.personal['lastName']}`;
  }

  get shownPhoto(): string | null {
    if (this.photoPreview) return this.photoPreview;
    return this.photoFailed ? null : this.photoUrl;
  }

  // ===================================================================
  // 1) Edição direta
  // ===================================================================
  get directFieldCount(): number {
    return 1 /* foto */ + 1 /* telemóvel */ + this.addressFields.length;
  }

  get dirty(): boolean {
    return !!this.photoFile || Object.keys(this.draft).some(k => this.draft[k] !== this.baseline[k]);
  }

  get errors(): Record<string, string> {
    const e: Record<string, string> = {};
    const d = this.draft;

    const phone = (d['phone'] || '').trim();
    const digits = phone.replace(/\D/g, '');
    if (!phone) e['phone'] = 'Indique um número de telemóvel.';
    else if (!/^\+?[0-9 ]+$/.test(phone) || digits.length < 9 || digits.length > 15) {
      e['phone'] = 'Número inválido. Use 9 a 15 dígitos (ex.: +244 923 456 789).';
    }

    const required: [string, string][] = [
      ['street', 'a rua'], ['number', 'o número'], ['neighborhood', 'o bairro'],
      ['city', 'a cidade'], ['province', 'a província'], ['country', 'o país']
    ];
    for (const [key, label] of required) {
      if (!(d[key] || '').trim()) e[key] = `Indique ${label}.`;
    }
    return e;
  }

  get hasErrors(): boolean {
    return Object.keys(this.errors).length > 0;
  }

  touch(key: string): void {
    this.touched[key] = true;
  }

  showError(key: string): boolean {
    return !!this.errors[key] && (this.touched[key] || this.submittedDirect);
  }

  onPhotoSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;

    this.photoError = '';
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      this.photoError = 'Formato inválido. Use JPG, PNG ou WebP.';
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      this.photoError = 'A imagem excede 2 MB.';
      return;
    }

    if (this.photoPreview) URL.revokeObjectURL(this.photoPreview);
    this.photoFile = file;
    this.photoPreview = URL.createObjectURL(file);
  }

  clearPhotoSelection(): void {
    if (this.photoPreview) URL.revokeObjectURL(this.photoPreview);
    this.photoFile = null;
    this.photoPreview = null;
    this.photoError = '';
  }

  resetDirect(): void {
    this.draft = { ...this.baseline };
    this.touched = {};
    this.submittedDirect = false;
    this.clearPhotoSelection();
  }

  saveDirect(): void {
    this.submittedDirect = true;
    if (this.hasErrors) {
      this.showToast('error', 'Corrija os campos assinalados antes de guardar.');
      return;
    }
    if (!this.dirty) return;

    this.savingDirect = true;

    // TODO: enviar `this.draft` (e `this.photoFile`) ao serviço do perfil.
    // O backend deve aceitar APENAS os campos desta lista (telemóvel e endereço) e a foto.
    setTimeout(() => {
      this.baseline = { ...this.draft };
      if (this.photoPreview) {
        this.photoUrl = this.photoPreview; // mantém a pré-visualização como foto atual
        this.photoFailed = false;
        this.photoPreview = null;
        this.photoFile = null;
      }
      this.touched = {};
      this.submittedDirect = false;
      this.savingDirect = false;
      this.showToast('success', 'Alterações guardadas com sucesso.');
    }, 700);
  }

  // ===================================================================
  // 2) Pedidos de alteração
  // ===================================================================
  get selectedDef(): ChangeTypeDef | null {
    return this.changeTypes.find(t => t.key === this.selectedType) ?? null;
  }

  get pendingCount(): number {
    return this.requests.filter(r => r.status === 'pending').length;
  }

  selectType(key: ChangeType): void {
    if (this.selectedType === key) return;
    this.selectedType = key;
    this.resetRequestForm();
  }

  private resetRequestForm(): void {
    const def = this.selectedDef;
    this.requestForm = {};
    if (def) {
      for (const f of def.fields) {
        // Pré-preenche com o valor atual para o colaborador só mudar o que precisa
        this.requestForm[f.key] = this.currentRaw(f.key);
      }
    }
    this.justification = '';
    this.attachment = null;
    this.attachmentError = '';
    this.submittedRequest = false;
  }

  cancelSelection(): void {
    this.selectedType = null;
    this.resetRequestForm();
  }

  private currentRaw(key: string): string {
    return this.personal[key] ?? this.bank[key] ?? '';
  }

  // Valor atual formatado para mostrar ao colaborador
  currentValue(field: RequestField): string {
    const raw = this.currentRaw(field.key);
    if (!raw) return '';
    if (field.type === 'date') return this.formatDate(raw);
    if (field.type === 'select' && field.options) {
      return field.options.find(o => o.value === raw)?.label ?? raw;
    }
    return raw;
  }

  formatDate(date: Date | string): string {
    return new Date(date).toLocaleDateString('pt-PT', { day: '2-digit', month: 'long', year: 'numeric' });
  }

  formatDateTime(date: Date): string {
    return new Date(date).toLocaleString('pt-PT', {
      day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  }

  private displayOf(field: RequestField, raw: string): string {
    if (!raw) return '—';
    if (field.type === 'date') return this.formatDate(raw);
    if (field.type === 'select' && field.options) {
      return field.options.find(o => o.value === raw)?.label ?? raw;
    }
    return raw;
  }

  private changedFields(): RequestField[] {
    const def = this.selectedDef;
    if (!def) return [];
    return def.fields.filter(f => (this.requestForm[f.key] || '').trim() !== this.currentRaw(f.key).trim());
  }

  get requestErrors(): Record<string, string> {
    const e: Record<string, string> = {};
    const def = this.selectedDef;
    if (!def) return e;

    const isNewRecord = def.key === 'dependent'; // todos os campos obrigatórios

    for (const f of def.fields) {
      const value = (this.requestForm[f.key] || '').trim();
      if (!value) e[f.key] = 'Campo obrigatório.';
      if (value && f.type === 'iban') {
        const iban = value.replace(/\s+/g, '').toUpperCase();
        if (!/^AO\d{23}$/.test(iban)) e[f.key] = 'IBAN angolano inválido (AO + 23 dígitos).';
      }
      if (value && f.type === 'date' && new Date(value) > new Date()) {
        e[f.key] = 'A data não pode ser futura.';
      }
    }

    if (!isNewRecord && this.changedFields().length === 0) {
      e['_none'] = 'Altere pelo menos um campo para submeter o pedido.';
    }

    if (this.justification.trim().length < 10) {
      e['_justification'] = 'Explique o motivo do pedido (mínimo 10 caracteres).';
    }
    if (def.document.required && !this.attachment) {
      e['_attachment'] = 'Anexe o documento comprovativo.';
    }
    return e;
  }

  get hasRequestErrors(): boolean {
    return Object.keys(this.requestErrors).length > 0;
  }

  showRequestError(key: string): boolean {
    return !!this.requestErrors[key] && this.submittedRequest;
  }

  onAttachmentSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;

    this.attachmentError = '';
    if (!['application/pdf', 'image/jpeg', 'image/png'].includes(file.type)) {
      this.attachmentError = 'Formato inválido. Use PDF, JPG ou PNG.';
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      this.attachmentError = 'O ficheiro excede 5 MB.';
      return;
    }
    this.attachment = file;
  }

  removeAttachment(): void {
    this.attachment = null;
  }

  formatSize(bytes: number): string {
    return bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1048576).toFixed(1)} MB`;
  }

  submitRequest(): void {
    const def = this.selectedDef;
    if (!def) return;

    this.submittedRequest = true;
    if (this.hasRequestErrors) {
      this.showToast('error', 'Verifique os campos assinalados antes de submeter.');
      return;
    }

    const fields = def.key === 'dependent' ? def.fields : this.changedFields();
    const changes = fields.map(f => ({
      label: f.label,
      from: def.key === 'dependent' ? '—' : this.displayOf(f, this.currentRaw(f.key)),
      to: this.displayOf(f, (this.requestForm[f.key] || '').trim())
    }));

    this.sendingRequest = true;

    // TODO: enviar o pedido (campos, justificação e ficheiro) ao serviço de pedidos.
    // O pedido fica "pendente" até o RH/administrador aprovar ou rejeitar.
    setTimeout(() => {
      const request: ChangeRequest = {
        id: 'PA-' + Date.now().toString().slice(-6),
        type: def.key,
        typeLabel: def.label,
        changes,
        justification: this.justification.trim(),
        attachmentName: this.attachment?.name ?? '',
        status: 'pending',
        createdAt: new Date()
      };
      this.requests = [request, ...this.requests];
      this.sendingRequest = false;
      this.cancelSelection();
      this.showToast('success', `Pedido ${request.id} enviado. Será analisado pelo RH.`);
    }, 700);
  }

  cancelRequest(request: ChangeRequest): void {
    if (request.status !== 'pending') return;
    // TODO: cancelar no serviço
    request.status = 'cancelled';
    this.showToast('success', `Pedido ${request.id} cancelado.`);
  }

  getStatusLabel(status: RequestStatus): string {
    switch (status) {
      case 'pending': return 'Pendente';
      case 'approved': return 'Aprovado';
      case 'rejected': return 'Rejeitado';
      default: return 'Cancelado';
    }
  }

  getStatusIcon(status: RequestStatus): string {
    switch (status) {
      case 'pending': return 'bi-hourglass-split';
      case 'approved': return 'bi-check-circle';
      case 'rejected': return 'bi-x-circle';
      default: return 'bi-slash-circle';
    }
  }

  trackByRequest(_: number, r: ChangeRequest): string { return r.id; }

  // ===================================================================
  // Toast
  // ===================================================================
  private showToast(type: 'success' | 'error', message: string): void {
    this.toast = { type, message };
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.toast = null;
      this.toastTimer = null;
    }, 4000);
  }

  dismissToast(): void {
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toast = null;
  }
}