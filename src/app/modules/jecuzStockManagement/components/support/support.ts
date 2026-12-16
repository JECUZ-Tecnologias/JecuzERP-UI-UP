import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslatePipe } from '../../pipes/translate-pipe';
import { LanguageService } from '../../services/laguagem.service';

interface Ticket {
  id: string;
  number: string;
  subject: string;
  description: string;
  category: 'technical' | 'billing' | 'feature' | 'other';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  attachments?: string[];
  comments?: TicketComment[];
  open?: boolean;
}

interface TicketComment {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  message: string;
  createdAt: string;
  isStaff: boolean;
}

interface FAQ {
  id: string;
  questionKey: string;
  answerKey: string;
  category: string;
  views: number;
  helpful: number;
  notHelpful: number;
  open?: boolean;
}

interface TicketCategoryOption {
  value: string;
  labelKey: string;
  icon: string;
}

interface PriorityOption {
  value: string;
  labelKey: string;
  color: string;
}

interface StatusOption {
  value: string;
  labelKey: string;
  icon: string;
}

interface FaqCategoryOption {
  value: string;
  labelKey: string;
}

@Component({
  selector: 'app-support',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslatePipe],
  templateUrl: './support.html',
  styleUrls: ['./support.scss']
})
export class Support implements OnInit {
  totalTickets: number = 0;
  openTickets: number = 0;
  resolvedTickets: number = 0;
  avgResponseTime: string = '2.5h';

  tickets: Ticket[] = [];
  filteredTickets: Ticket[] = [];
  selectedTicket: Ticket | null = null;
  newComment: string = '';

  faqs: FAQ[] = [];
  filteredFaqs: FAQ[] = [];

  showTicketForm: boolean = false;
  newTicket: {
    subject: string;
    description: string;
    category: string;
    priority: string;
    attachments: File[];
  } = {
    subject: '',
    description: '',
    category: 'technical',
    priority: 'medium',
    attachments: []
  };

  showContactForm: boolean = false;
  contactMessage: {
    name: string;
    email: string;
    subject: string;
    message: string;
  } = {
    name: 'Jo�o Silva',
    email: 'joao.silva@empresa.com',
    subject: '',
    message: ''
  };

  searchTerm: string = '';
  statusFilter: string = 'all';
  categoryFilter: string = 'all';
  faqSearchTerm: string = '';
  faqCategoryFilter: string = 'all';

  activeTab: 'tickets' | 'faq' | 'contact' = 'tickets';

  ticketCategories: TicketCategoryOption[] = [
    { value: 'technical', labelKey: 'support.category_technical', icon: 'bi bi-gear' },
    { value: 'billing', labelKey: 'support.category_billing', icon: 'bi bi-currency-dollar' },
    { value: 'feature', labelKey: 'support.category_feature', icon: 'bi bi-lightbulb' },
    { value: 'other', labelKey: 'support.category_other', icon: 'bi bi-chat-dots' }
  ];

  priorities: PriorityOption[] = [
    { value: 'low', labelKey: 'support.priority_low', color: '#10b981' },
    { value: 'medium', labelKey: 'support.priority_medium', color: '#f59e0b' },
    { value: 'high', labelKey: 'support.priority_high', color: '#ef4444' },
    { value: 'urgent', labelKey: 'support.priority_urgent', color: '#dc2626' }
  ];

  statuses: StatusOption[] = [
    { value: 'open', labelKey: 'support.status_open', icon: 'bi bi-envelope' },
    { value: 'in_progress', labelKey: 'support.status_in_progress', icon: 'bi bi-hourglass-split' },
    { value: 'resolved', labelKey: 'support.status_resolved', icon: 'bi bi-check-circle' },
    { value: 'closed', labelKey: 'support.status_closed', icon: 'bi bi-archive' }
  ];

  faqCategories: FaqCategoryOption[] = [
    { value: 'products', labelKey: 'support.category_products' },
    { value: 'movements', labelKey: 'support.category_movements' },
    { value: 'stock', labelKey: 'support.category_stock' },
    { value: 'reports', labelKey: 'support.category_reports' },
    { value: 'users', labelKey: 'support.category_users' }
  ];

  constructor(private languageService: LanguageService) {}

  ngOnInit(): void {
    this.loadTickets();
    this.loadFAQs();
    this.updateStats();
    this.initializeFaqsOpen();
  }

  translate(key: string): string {
    return this.languageService.translate(key);
  }

  initializeFaqsOpen(): void {
    this.faqs.forEach(faq => faq.open = false);
    this.filteredFaqs.forEach(faq => faq.open = false);
  }

  loadTickets(): void {
    this.tickets = [
      {
        id: '1', number: 'SUP-001', subject: 'Erro ao gerar relat�rio de stock',
        description: 'Estou tentando gerar o relat�rio de stock, mas aparece um erro de timeout.',
        category: 'technical', priority: 'high', status: 'in_progress',
        createdAt: '2024-03-25T09:00:00', updatedAt: '2024-03-26T10:30:00', createdBy: 'Jo�o Silva',
        comments: [{ id: '1', userId: '1', userName: 'Suporte T�cnico', userAvatar: '', message: 'Ol� Jo�o, estamos analisando o problema.', createdAt: '2024-03-25T10:00:00', isStaff: true }]
      },
      {
        id: '2', number: 'SUP-002', subject: 'D�vida sobre transfer�ncia entre armaz�ns',
        description: 'Como fa�o para transferir produtos entre armaz�ns?',
        category: 'technical', priority: 'medium', status: 'open',
        createdAt: '2024-03-26T14:00:00', updatedAt: '2024-03-26T14:00:00', createdBy: 'Maria Ferreira'
      },
      {
        id: '3', number: 'SUP-003', subject: 'Sugest�o: Adicionar campo de observa��o nas sa�das',
        description: 'Seria �til adicionar um campo de observa��o nas sa�das de stock.',
        category: 'feature', priority: 'low', status: 'open',
        createdAt: '2024-03-24T11:00:00', updatedAt: '2024-03-24T11:00:00', createdBy: 'Ant�nio Costa'
      },
      {
        id: '4', number: 'SUP-004', subject: 'Problema com fatura��o',
        description: 'As faturas n�o est�o sendo geradas corretamente.',
        category: 'billing', priority: 'urgent', status: 'resolved',
        createdAt: '2024-03-23T08:00:00', updatedAt: '2024-03-25T16:00:00', createdBy: 'Pedro Almeida',
        comments: [{ id: '1', userId: '2', userName: 'Suporte Financeiro', userAvatar: '', message: 'Problema identificado e corrigido.', createdAt: '2024-03-25T16:00:00', isStaff: true }]
      }
    ];
    this.applyFilters();
  }

  loadFAQs(): void {
    this.faqs = [
      { id: '1', questionKey: 'support.faq_q1', answerKey: 'support.faq_a1', category: 'products', views: 150, helpful: 120, notHelpful: 5, open: false },
      { id: '2', questionKey: 'support.faq_q2', answerKey: 'support.faq_a2', category: 'movements', views: 98, helpful: 85, notHelpful: 3, open: false },
      { id: '3', questionKey: 'support.faq_q3', answerKey: 'support.faq_a3', category: 'movements', views: 76, helpful: 70, notHelpful: 2, open: false },
      { id: '4', questionKey: 'support.faq_q4', answerKey: 'support.faq_a4', category: 'reports', views: 120, helpful: 110, notHelpful: 4, open: false },
      { id: '5', questionKey: 'support.faq_q5', answerKey: 'support.faq_a5', category: 'users', views: 65, helpful: 58, notHelpful: 2, open: false },
      { id: '6', questionKey: 'support.faq_q6', answerKey: 'support.faq_a6', category: 'stock', views: 45, helpful: 40, notHelpful: 1, open: false }
    ];
    this.filteredFaqs = [...this.faqs];
  }

  updateStats(): void {
    this.totalTickets = this.tickets.length;
    this.openTickets = this.tickets.filter(t => t.status === 'open' || t.status === 'in_progress').length;
    this.resolvedTickets = this.tickets.filter(t => t.status === 'resolved' || t.status === 'closed').length;
  }

  applyFilters(): void {
    let filtered = [...this.tickets];
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(t => t.subject.toLowerCase().includes(term) || t.number.toLowerCase().includes(term) || t.description.toLowerCase().includes(term));
    }
    if (this.statusFilter !== 'all') filtered = filtered.filter(t => t.status === this.statusFilter);
    if (this.categoryFilter !== 'all') filtered = filtered.filter(t => t.category === this.categoryFilter);
    this.filteredTickets = filtered;
  }

  applyFaqFilters(): void {
    let filtered = [...this.faqs];
    if (this.faqSearchTerm) {
      const term = this.faqSearchTerm.toLowerCase();
      filtered = filtered.filter(f => this.translate(f.questionKey).toLowerCase().includes(term) || this.translate(f.answerKey).toLowerCase().includes(term));
    }
    if (this.faqCategoryFilter !== 'all') filtered = filtered.filter(f => f.category === this.faqCategoryFilter);
    this.filteredFaqs = filtered;
  }

  resetFilters(): void { this.searchTerm = ''; this.statusFilter = 'all'; this.categoryFilter = 'all'; this.applyFilters(); }
  resetFaqFilters(): void { this.faqSearchTerm = ''; this.faqCategoryFilter = 'all'; this.applyFaqFilters(); }
  openTicket(ticket: Ticket): void { this.selectedTicket = ticket; }
  closeTicketDetails(): void { this.selectedTicket = null; this.newComment = ''; }

  addComment(): void {
    if (!this.newComment.trim()) return;
    if (this.selectedTicket) {
      const comment: TicketComment = { id: Date.now().toString(), userId: 'current', userName: 'Jo�o Silva', userAvatar: '', message: this.newComment, createdAt: new Date().toISOString(), isStaff: false };
      if (!this.selectedTicket.comments) this.selectedTicket.comments = [];
      this.selectedTicket.comments.push(comment);
      this.selectedTicket.updatedAt = new Date().toISOString();
      this.newComment = '';
    }
  }

  createTicket(): void {
    if (!this.newTicket.subject || !this.newTicket.description) { alert(this.translate('alerts.fill_required_fields')); return; }
    const newTicket: Ticket = { id: Date.now().toString(), number: `SUP-${String(this.tickets.length + 1).padStart(3, '0')}`, subject: this.newTicket.subject, description: this.newTicket.description, category: this.newTicket.category as any, priority: this.newTicket.priority as any, status: 'open', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), createdBy: 'Jo�o Silva' };
    this.tickets.unshift(newTicket);
    this.updateStats(); this.applyFilters();
    this.showTicketForm = false;
    this.newTicket = { subject: '', description: '', category: 'technical', priority: 'medium', attachments: [] };
    alert(this.translate('alerts.ticket_created'));
  }

  sendContactMessage(): void {
    if (!this.contactMessage.subject || !this.contactMessage.message) { alert(this.translate('alerts.fill_required_fields')); return; }
    alert(this.translate('alerts.message_sent'));
    this.contactMessage = { name: 'Jo�o Silva', email: 'joao.silva@empresa.com', subject: '', message: '' };
    this.showContactForm = false;
  }

  markHelpful(faq: FAQ): void { faq.helpful++; alert(this.translate('alerts.thanks_feedback')); }
  markNotHelpful(faq: FAQ): void { faq.notHelpful++; alert(this.translate('alerts.sorry_not_helpful')); }
  toggleFaq(faq: FAQ): void { faq.open = !faq.open; }

  getStatusIcon(status: string): string { const s = this.statuses.find(x => x.value === status); return s ? s.icon : 'bi bi-question-circle'; }
  getStatusLabel(status: string): string { const s = this.statuses.find(x => x.value === status); return s ? this.translate(s.labelKey) : status; }
  getPriorityColor(priority: string): string { const p = this.priorities.find(x => x.value === priority); return p ? p.color : '#6c757d'; }
  getPriorityLabel(priority: string): string { const p = this.priorities.find(x => x.value === priority); return p ? this.translate(p.labelKey) : priority; }
  getCategoryIcon(category: string): string { const c = this.ticketCategories.find(x => x.value === category); return c ? c.icon : 'bi bi-chat-dots'; }
  getCategoryLabel(category: string): string { const c = this.ticketCategories.find(x => x.value === category); return c ? this.translate(c.labelKey) : category; }

  formatDate(date: string): string { return new Date(date).toLocaleDateString('pt-PT', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }); }

  formatRelativeDate(date: string): string {
    const diff = Math.floor((Date.now() - new Date(date).getTime()) / 60000);
    if (diff < 60) return `${diff} ${this.translate('support.minutes_ago')}`;
    if (diff < 1440) return `${Math.floor(diff / 60)} ${this.translate('support.hours_ago')}`;
    return `${Math.floor(diff / 1440)} ${this.translate('support.days_ago')}`;
  }

  changeTab(tab: 'tickets' | 'faq' | 'contact'): void { this.activeTab = tab; this.selectedTicket = null; this.showTicketForm = false; this.showContactForm = false; }
  getTicketCommentsCount(ticket: Ticket): number { return ticket.comments?.length || 0; }
  hasComments(ticket: Ticket): boolean { return (ticket.comments?.length || 0) > 0; }
}



