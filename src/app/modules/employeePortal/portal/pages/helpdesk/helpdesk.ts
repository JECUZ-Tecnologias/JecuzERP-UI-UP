import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HelpdeskService } from '../../../core/services/helpdesk.service';
import { HelpArticle, FaqItem, TicketSummary, CategoryOption, TicketCategory } from '../../../core/models/helpdesk.model';

@Component({
  selector: 'app-helpdesk',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './helpdesk.html',
  styleUrls: ['./helpdesk.scss']
})
export class Helpdesk implements OnInit {
  articles: HelpArticle[] = [];
  filteredArticles: HelpArticle[] = [];
  faqs: FaqItem[] = [];
  categories: CategoryOption[] = [];
  summary!: TicketSummary;
  loading = true;
  searchTerm = '';
  activeCategory: 'all' | TicketCategory = 'all';
  openFaq: number | null = null;

  constructor(private service: HelpdeskService) { }

  ngOnInit(): void {
    this.categories = this.service.getCategories();
    this.service.getSummary().subscribe(s => this.summary = s);
    this.service.getArticles().subscribe(a => { this.articles = a; this.applyFilter(); });
    this.service.getFaqs().subscribe(f => { this.faqs = f; this.loading = false; });
  }

  setCategory(c: 'all' | TicketCategory): void { this.activeCategory = c; this.applyFilter(); }
  onSearch(): void { this.applyFilter(); }

  applyFilter(): void {
    let list = [...this.articles];
    if (this.activeCategory !== 'all') list = list.filter(a => a.category === this.activeCategory);
    if (this.searchTerm.trim()) {
      const t = this.searchTerm.toLowerCase();
      list = list.filter(a => a.title.toLowerCase().includes(t) || a.summary.toLowerCase().includes(t));
    }
    this.filteredArticles = list;
  }

  toggleFaq(id: number): void { this.openFaq = this.openFaq === id ? null : id; }
  isFaqOpen(id: number): boolean { return this.openFaq === id; }

  getCategoryLabel(c: string): string {
    const m: any = { hr: 'RH', it: 'TI', finance: 'Financeiro', payroll: 'Processamento', benefits: 'Benefícios', facilities: 'Instalações', training: 'Formação', other: 'Outro' };
    return m[c] || c;
  }
  getCategoryIcon(c: string): string {
    const m: any = { hr: 'fa-user-tie', it: 'fa-laptop-code', finance: 'fa-money-bill-wave', payroll: 'fa-file-invoice-dollar', benefits: 'fa-gift', facilities: 'fa-building', training: 'fa-graduation-cap', other: 'fa-ellipsis-h' };
    return m[c] || 'fa-file';
  }
  getCategoryColor(c: string): string {
    const opt = this.categories.find(x => x.value === c);
    return opt?.color || '#64748b';
  }
}