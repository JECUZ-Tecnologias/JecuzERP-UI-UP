import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LanguageService } from '../../services/laguagem.service';
interface FAQItem {
  id: string;
  questionKey: string;
  answerKey: string;
  category: string;
  views: number;
  helpful: number;
  notHelpful: number;
  open: boolean;
}

interface Category {
  value: string;
  labelKey: string;
  icon: string;
}

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './faq.html',
  styleUrls: ['./faq.scss']
})
export class FAQ implements OnInit {
  searchTerm: string = '';
  selectedCategory: string = 'all';

  categories: Category[] = [
    { value: 'all', labelKey: 'support.category_all', icon: 'bi bi-grid' },
    { value: 'products', labelKey: 'support.category_products', icon: 'bi bi-box' },
    { value: 'movements', labelKey: 'support.category_movements', icon: 'bi bi-arrow-left-right' },
    { value: 'stock', labelKey: 'support.category_stock', icon: 'bi bi-pie-chart' },
    { value: 'reports', labelKey: 'support.category_reports', icon: 'bi bi-graph-up' },
    { value: 'users', labelKey: 'support.category_users', icon: 'bi bi-people' }
  ];

  faqs: FAQItem[] = [];

  filteredFaqs: FAQItem[] = [];

  constructor(private languageService: LanguageService) {}

  ngOnInit(): void {
    this.loadFaqs();
    this.filteredFaqs = [...this.faqs];
  }

  loadFaqs(): void {
    this.faqs = [
      {
        id: '1',
        questionKey: 'support.faq_q1',
        answerKey: 'support.faq_a1',
        category: 'products',
        views: 1250,
        helpful: 342,
        notHelpful: 12,
        open: false
      },
      {
        id: '2',
        questionKey: 'support.faq_q2',
        answerKey: 'support.faq_a2',
        category: 'movements',
        views: 890,
        helpful: 234,
        notHelpful: 8,
        open: false
      },
      {
        id: '3',
        questionKey: 'support.faq_q3',
        answerKey: 'support.faq_a3',
        category: 'movements',
        views: 723,
        helpful: 198,
        notHelpful: 5,
        open: false
      },
      {
        id: '4',
        questionKey: 'support.faq_q4',
        answerKey: 'support.faq_a4',
        category: 'reports',
        views: 567,
        helpful: 156,
        notHelpful: 4,
        open: false
      },
      {
        id: '5',
        questionKey: 'support.faq_q5',
        answerKey: 'support.faq_a5',
        category: 'users',
        views: 432,
        helpful: 120,
        notHelpful: 3,
        open: false
      },
      {
        id: '6',
        questionKey: 'support.faq_q6',
        answerKey: 'support.faq_a6',
        category: 'stock',
        views: 345,
        helpful: 98,
        notHelpful: 2,
        open: false
      }
    ];
  }

  translate(key: string): string {
    return this.languageService.translate(key);
  }

  getQuestion(faq: FAQItem): string {
    return this.translate(faq.questionKey);
  }

  getAnswer(faq: FAQItem): string {
    return this.translate(faq.answerKey);
  }

  applyFilters(): void {
    let filtered = [...this.faqs];

    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(f => {
        const question = this.getQuestion(f).toLowerCase();
        const answer = this.getAnswer(f).toLowerCase();
        return question.includes(term) || answer.includes(term);
      });
    }

    if (this.selectedCategory !== 'all') {
      filtered = filtered.filter(f => f.category === this.selectedCategory);
    }

    this.filteredFaqs = filtered;
  }

  resetFilters(): void {
    this.searchTerm = '';
    this.selectedCategory = 'all';
    this.applyFilters();
  }

  toggleFaq(faq: FAQItem): void {
    faq.open = !faq.open;
  }

  markHelpful(faq: FAQItem): void {
    faq.helpful++;
    alert(this.translate('alerts.thanks_feedback'));
  }

  markNotHelpful(faq: FAQItem): void {
    faq.notHelpful++;
    alert(this.translate('alerts.sorry_not_helpful'));
  }
}


