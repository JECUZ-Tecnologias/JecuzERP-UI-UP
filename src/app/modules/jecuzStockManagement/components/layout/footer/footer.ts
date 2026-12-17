import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Language, LanguageService } from '../../../services/laguagem.service';
import{ TranslatePipe } from '../../../pipes/translate-pipe';
import { Subscription } from 'rxjs';

interface QuickLink {
  path: string;
  labelKey: string;
}

interface LegalLink {
  path: string;
  labelKey: string;
}

interface SocialLink {
  icon: string;
  url: string;
  labelKey: string;
}

interface LanguageOption {
  code: Language;
  flag: string;
  labelKey: string;
}

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink, TranslatePipe],
  templateUrl: './footer.html',
  styleUrls: ['./footer.scss']
})
export class Footer implements OnInit, OnDestroy {
  currentYear: number = new Date().getFullYear();
  version: string = '2.0.0';
  currentLanguage: Language = 'pt';
  showLanguageMenu: boolean = false;
  private languageSubscription: Subscription;

  // Links úteis
  quickLinks: QuickLink[] = [
    { path: '/stock-management/dashboard', labelKey: 'footer.dashboard' },
    { path: '/stock-management/warehouses', labelKey: 'footer.warehouses' },
    { path: '/stock-management/products', labelKey: 'footer.products' },
    { path: '/stock-management/history', labelKey: 'footer.movements' },
    { path: '/stock-management/reports', labelKey: 'footer.reports' }
  ];

  // Links de suporte
  supportLinks: QuickLink[] = [
    { path: '/stock-management/help', labelKey: 'footer.help_center' },
    { path: '/stock-management/faq', labelKey: 'footer.faq' },
    { path: '/stock-management/contact', labelKey: 'footer.contact' },
    { path: '/stock-management/technical-support', labelKey: 'footer.tech_support' }
  ];

  // Links legais
  legalLinks: LegalLink[] = [
    { path: '/stock-management/terms', labelKey: 'footer.terms' },
    { path: '/stock-management/privacy', labelKey: 'footer.privacy' },
    { path: '/stock-management/cookies', labelKey: 'footer.cookies' }
  ];

  // Redes sociais
  socialLinks: SocialLink[] = [
    { icon: 'bi bi-facebook', url: 'https://facebook.com', labelKey: 'social.facebook' },
    { icon: 'bi bi-instagram', url: 'https://instagram.com', labelKey: 'social.instagram' },
    { icon: 'bi bi-linkedin', url: 'https://linkedin.com', labelKey: 'social.linkedin' },
    { icon: 'bi bi-github', url: 'https://github.com', labelKey: 'social.github' }
  ];

  // Idiomas disponíveis
  languages: LanguageOption[] = [
    { code: 'pt', flag: '🇵🇹', labelKey: 'language.portuguese' },
    { code: 'en', flag: '🇺🇸', labelKey: 'language.english' }
  ];

  constructor(private languageService: LanguageService) {
    this.languageSubscription = this.languageService.language$.subscribe(lang => {
      this.currentLanguage = lang;
    });
  }

  ngOnInit(): void {
    this.currentLanguage = this.languageService.getCurrentLanguage();
  }

  ngOnDestroy(): void {
    if (this.languageSubscription) {
      this.languageSubscription.unsubscribe();
    }
  }

  translate(key: string): string {
    return this.languageService.translate(key);
  }

  changeLanguage(language: Language): void {
    this.languageService.setLanguage(language);
    this.showLanguageMenu = false;
  }

  toggleLanguageMenu(): void {
    this.showLanguageMenu = !this.showLanguageMenu;
  }

  getLanguageName(): string {
    const lang = this.languages.find(l => l.code === this.currentLanguage);
    return lang ? this.translate(lang.labelKey) : 'Português';
  }

  getLanguageFlag(code: Language): string {
    const lang = this.languages.find(l => l.code === code);
    return lang ? lang.flag : '🇵🇹';
  }
}

