import { Component, OnInit, OnDestroy, AfterViewInit, ElementRef, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PersonalProfileService } from '../../../../core/services/personal-profile.service';
import {
  PersonalProfile,
  Identification,
  Contact
} from '../../../../core/models/personal-profile.model';

type DocStatus = 'expired' | 'expiring' | 'valid';

@Component({
  selector: 'app-profile-personal',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './personal.html',
  styleUrls: ['./personal.scss']
})
export class ProfilePersonal implements OnInit, AfterViewInit, OnDestroy {

  profile: PersonalProfile | null = null;
  loading = true;
  error = false;

  // Foto indisponível → mostra as iniciais
  photoFailed = false;

  // Feedback do botão "copiar"
  copiedKey = '';
  private copyTimer?: ReturnType<typeof setTimeout>;

  // Atalhos para as restantes páginas do perfil
  readonly profileLinks = [
    { label: 'Dados Profissionais', route: '/portal/profile/professional', icon: 'fa-briefcase' },
    { label: 'Dados Bancários', route: '/portal/profile/bank', icon: 'fa-university' },
    { label: 'Dependentes', route: '/portal/profile/dependents', icon: 'fa-users' },
    { label: 'Documentos', route: '/portal/documents/personal', icon: 'fa-folder-open' }
  ];

  constructor(
    private profileService: PersonalProfileService,
    private host: ElementRef<HTMLElement>
  ) { }

  ngOnInit(): void {
    this.loadProfile();
  }

  ngAfterViewInit(): void {
    this.removeShellGutters();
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

  ngOnDestroy(): void {
    if (this.copyTimer) clearTimeout(this.copyTimer);
  }

  loadProfile(): void {
    this.loading = true;
    this.error = false;
    this.profileService.getPersonalProfile().subscribe({
      next: (data) => {
        this.profile = data;
        this.photoFailed = false;
        this.loading = false;
      },
      error: () => {
        this.error = true;
        this.loading = false;
      }
    });
  }

  // ===================================================================
  // Formatação
  // ===================================================================
  formatDate(date: Date | string): string {
    return new Date(date).toLocaleDateString('pt-PT', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  }

  getAge(birthDate: Date | string): number {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  }

  // Ex.: "3 anos e 2 meses"
  getTenure(hireDate: Date | string): string {
    const start = new Date(hireDate);
    const now = new Date();
    let months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
    if (now.getDate() < start.getDate()) months--;
    if (months < 0) months = 0;

    const years = Math.floor(months / 12);
    const rest = months % 12;
    const y = years ? `${years} ${years === 1 ? 'ano' : 'anos'}` : '';
    const m = rest ? `${rest} ${rest === 1 ? 'mês' : 'meses'}` : '';
    if (y && m) return `${y} e ${m}`;
    return y || m || 'Menos de 1 mês';
  }

  getInitials(name: string): string {
    return (name || '')
      .split(' ')
      .filter(Boolean)
      .map(p => p.charAt(0))
      .slice(0, 2)
      .join('')
      .toUpperCase();
  }

  getGenderLabel(gender: string): string {
    switch (gender) {
      case 'male': return 'Masculino';
      case 'female': return 'Feminino';
      default: return 'Outro';
    }
  }

  // ===================================================================
  // Contactos
  // ===================================================================
  getContactIcon(type: string): string {
    switch (type) {
      case 'phone': return 'fa-phone';
      case 'mobile': return 'fa-mobile-alt';
      case 'email': return 'fa-envelope';
      default: return 'fa-address-book';
    }
  }

  getContactLabel(type: string): string {
    switch (type) {
      case 'phone': return 'Telefone fixo';
      case 'mobile': return 'Telemóvel';
      case 'email': return 'Email';
      default: return 'Contacto';
    }
  }

  getContactHref(contact: Contact): string | null {
    const value = (contact.value || '').trim();
    if (!value) return null;
    if (contact.type === 'email') return `mailto:${value}`;
    if (contact.type === 'phone' || contact.type === 'mobile') return `tel:${value.replace(/\s+/g, '')}`;
    return null;
  }

  // ===================================================================
  // Documentos
  // ===================================================================
  getDaysLeft(doc: Identification): number {
    const diff = new Date(doc.expiryDate).getTime() - new Date().getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  }

  isDocumentExpiring(doc: Identification): boolean {
    const diffDays = this.getDaysLeft(doc);
    return diffDays > 0 && diffDays < 90;
  }

  isDocumentExpired(doc: Identification): boolean {
    return new Date(doc.expiryDate) < new Date();
  }

  getDocStatus(doc: Identification): DocStatus {
    if (this.isDocumentExpired(doc)) return 'expired';
    if (this.isDocumentExpiring(doc)) return 'expiring';
    return 'valid';
  }

  getDocStatusLabel(doc: Identification): string {
    const days = this.getDaysLeft(doc);
    switch (this.getDocStatus(doc)) {
      case 'expired': {
        const ago = Math.abs(days);
        return `Expirou há ${ago} ${ago === 1 ? 'dia' : 'dias'}`;
      }
      case 'expiring':
        return `Expira em ${days} ${days === 1 ? 'dia' : 'dias'}`;
      default:
        return 'Válido';
    }
  }

  get expiredCount(): number {
    return (this.profile?.identifications ?? []).filter(d => this.isDocumentExpired(d)).length;
  }

  get expiringCount(): number {
    return (this.profile?.identifications ?? []).filter(d => this.isDocumentExpiring(d)).length;
  }

  get validDocsCount(): number {
    return (this.profile?.identifications ?? []).filter(d => this.getDocStatus(d) === 'valid').length;
  }

  // ===================================================================
  // Endereço
  // ===================================================================
  get fullAddress(): string {
    const a = this.profile?.address;
    if (!a) return '';
    return [
      `${a.street}, nº ${a.number}`,
      a.neighborhood,
      `${a.city}, ${a.province}`,
      `${a.country} — ${a.postalCode}`
    ].filter(Boolean).join('\n');
  }

  get mapsUrl(): string {
    const a = this.profile?.address;
    if (!a) return '';
    const query = [a.street, a.number, a.neighborhood, a.city, a.province, a.country].filter(Boolean).join(', ');
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);
  }

  // ===================================================================
  // Completude do perfil
  // ===================================================================
  get missingItems(): string[] {
    const p = this.profile;
    if (!p) return [];
    const missing: string[] = [];
    const info = p.personalInfo;

    if (!info.photoUrl || this.photoFailed) missing.push('Fotografia');
    if (!info.birthDate) missing.push('Data de nascimento');
    if (!info.nationality) missing.push('Nacionalidade');
    if (!info.maritalStatus) missing.push('Estado civil');

    if (!p.identifications?.length) missing.push('Documento de identificação');

    const a = p.address;
    if (!a || !a.street || !a.city || !a.province || !a.country) missing.push('Endereço completo');

    const contacts = p.contacts ?? [];
    if (!contacts.some(c => c.type === 'email')) missing.push('Email');
    if (!contacts.some(c => c.type === 'mobile')) missing.push('Telemóvel');

    return missing;
  }

  get completion(): number {
    const total = 8; // número de verificações em missingItems
    return Math.round(((total - this.missingItems.length) / total) * 100);
  }

  // ===================================================================
  // Copiar para a área de transferência
  // ===================================================================
  copy(text: string, key: string): void {
    const done = () => {
      this.copiedKey = key;
      if (this.copyTimer) clearTimeout(this.copyTimer);
      this.copyTimer = setTimeout(() => (this.copiedKey = ''), 1800);
    };

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => { });
    }
  }
}