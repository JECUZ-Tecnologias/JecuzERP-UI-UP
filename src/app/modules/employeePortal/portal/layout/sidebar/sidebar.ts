import { Component, EventEmitter, Input, Output, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';

interface MenuItem {
  label: string;
  icon: string;
  type: 'link' | 'group';
  route?: string;
  badge?: number; // Novo campo para badge
  children?: MenuItem[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.scss'],
})
export class Sidebar {
  @Input() mobileOpen = false;
  @Output() closeMobile = new EventEmitter<void>();
  @Output() toggleCollapse = new EventEmitter<void>();

  expandedMenus: { [key: string]: boolean } = {};
  searchTerm = '';
  collapsed = false;
  userMenuOpen = false;

  user = {
    name: 'João Silva',
    role: 'Analista de TI',
    avatar: 'https://i.pravatar.cc/60?img=11'
  };

  menuSections: { title: string; items: MenuItem[] }[] = [
    {
      title: 'Principal',
      items: [
        { label: 'Dashboard', icon: 'bi-speedometer2', type: 'link', route: '/portal/dashboard' },
        { label: 'Notificações', icon: 'bi-bell', type: 'link', route: '/portal/notifications', badge: 3 },
      ],
    },
    {
      title: 'Gestão Pessoal',
      items: [
        {
          label: 'Meu Perfil',
          icon: 'bi-person',
          type: 'group',
          children: [
            { label: 'Meus Dados', icon: 'bi-person', type: 'link', route: '/portal/profile/personal' },
            { label: 'Dados Profissionais', icon: 'bi-briefcase', type: 'link', route: '/portal/profile/professional' },
            { label: 'Dados Bancários', icon: 'bi-bank', type: 'link', route: '/portal/profile/bank' },
            { label: 'Dependentes', icon: 'bi-people', type: 'link', route: '/portal/profile/dependents' },
          ],
        },
        {
          label: 'Assiduidade',
          icon: 'bi-clock',
          type: 'group',
          children: [
            { label: 'Ponto', icon: 'bi-fingerprint', type: 'link', route: '/portal/attendance/time' },
            { label: 'Minha Assiduidade', icon: 'bi-calendar-check', type: 'link', route: '/portal/attendance/time-history' },
            { label: 'Horários', icon: 'bi-clock-history', type: 'link', route: '/portal/attendance/schedules' },
            { label: 'Faltas', icon: 'bi-x-circle', type: 'link', route: '/portal/attendance/my-faults' },
            { label: 'Ausências', icon: 'bi-calendar-minus', type: 'link', route: '/portal/attendance/my-absences' },

            { label: 'Banco de Horas', icon: 'bi-bank', type: 'link', route: '/portal/attendance/bank-balance' },
          ],
        },
        {
          label: 'Férias e Licenças',
          icon: 'bi-calendar-heart',
          type: 'group',
          children: [
            { label: 'Minhas Férias', icon: 'bi-person', type: 'link', route: '/portal/vacation/mine' },
            { label: 'Solicitar Férias', icon: 'bi-send', type: 'link', route: '/portal/vacation/request' },
            { label: 'Saldo', icon: 'bi-wallet2', type: 'link', route: '/portal/vacation/balance' },
            { label: 'Calendário', icon: 'bi-calendar3', type: 'link', route: '/portal/vacation/calendar' },
            { label: 'Férias da Equipa', icon: 'bi-people', type: 'link', route: '/portal/vacation/team' },
            { label: 'Licenças', icon: 'bi-file-earmark-text', type: 'link', route: '/portal/vacation/absence' },
          ],
        },
      ],
    },
    {
      title: 'Carreira',
      items: [
        {
          label: 'Formação e Desenvolvimento',
          icon: 'bi-mortarboard',
          type: 'group',
          children: [
            { label: 'Catálogo de Formações', icon: 'bi-book', type: 'link', route: '/portal/training/catalog' },
            { label: 'Minhas Formações', icon: 'bi-journal-check', type: 'link', route: '/portal/training/mine' },
            { label: 'Em Curso', icon: 'bi-hourglass-split', type: 'link', route: '/portal/training/in-progress' },
            { label: 'Concluídas', icon: 'bi-check-circle', type: 'link', route: '/portal/training/completed' },
            { label: 'Plano de Desenvolvimento', icon: 'bi-graph-up', type: 'link', route: '/portal/training/development-plan' },
          ],
        },
        {
          label: 'Carreira',
          icon: 'bi-graph-up-arrow',
          type: 'group',
          children: [
            { label: 'Avaliações de Desempenho', icon: 'bi-clipboard-data', type: 'link', route: '/portal/evaluations' },
            { label: 'Objetivos', icon: 'bi-bullseye', type: 'link', route: '/portal/evaluations/objectives' },
            { label: 'Promoções', icon: 'bi-arrow-up-circle', type: 'link', route: '/portal/career/promotions' },
            { label: 'Progressões', icon: 'bi-bar-chart', type: 'link', route: '/portal/career/progressions' },
          ],
        },
      ],
    },
    {
      title: 'Financeiro',
      items: [
        {
          label: 'Remuneração',
          icon: 'bi-cash-stack',
          type: 'group',
          children: [
            { label: 'Meu Salário', icon: 'bi-cash', type: 'link', route: '/portal/payments/salary' },
            { label: 'Recibos de Vencimento', icon: 'bi-receipt', type: 'link', route: '/portal/payments/receipts' },
            { label: 'Adiantamentos', icon: 'bi-bank', type: 'link', route: '/portal/payments/advances' },
            { label: 'Bonificações', icon: 'bi-trophy', type: 'link', route: '/portal/payments/bonuses' },
            { label: 'Reembolsos', icon: 'bi-arrow-counterclockwise', type: 'link', route: '/portal/payments/reimbursements' },
            { label: 'Histórico de Pagamentos', icon: 'bi-clock-history', type: 'link', route: '/portal/payments/history' },
          ],
        },
        {
          label: 'Benefícios',
          icon: 'bi-gift',
          type: 'group',
          children: [
            { label: 'Meus Benefícios', icon: 'bi-heart', type: 'link', route: '/portal/benefits/mine' },
            { label: 'Benefícios Disponíveis', icon: 'bi-list-check', type: 'link', route: '/portal/benefits/available' },
            { label: 'Histórico', icon: 'bi-clock-history', type: 'link', route: '/portal/benefits/history' },
          ],
        },
      ],
    },
    {
      title: 'Serviços',
      items: [
        {
          label: 'Pedidos',
          icon: 'bi-chat-left-text',
          type: 'group',
          children: [
            { label: 'Novo Pedido', icon: 'bi-plus-circle', type: 'link', route: '/portal/requests/new' },
            { label: 'Meus Pedidos', icon: 'bi-folder2-open', type: 'link', route: '/portal/requests/ongoing', badge: 2 },
            { label: 'Pendentes', icon: 'bi-hourglass-split', type: 'link', route: '/portal/requests/pending', badge: 4 },
            { label: 'Histórico', icon: 'bi-clock-history', type: 'link', route: '/portal/requests/history' },
          ],
        },
        {
          label: 'Documentos',
          icon: 'bi-folder',
          type: 'group',
          children: [
            { label: 'Meus Documentos', icon: 'bi-file-earmark', type: 'link', route: '/portal/documents/personal' },
            { label: 'Declarações', icon: 'bi-file-earmark-check', type: 'link', route: '/portal/documents/declarations' },
            { label: 'Certificados', icon: 'bi-award', type: 'link', route: '/portal/documents/certificates' },
          ],
        },
        {
          label: 'Atendimento',
          icon: 'bi-headset',
          type: 'group',
          children: [
            { label: 'Central de Ajuda', icon: 'bi-question-circle', type: 'link', route: '/portal/helpdesk' },
            { label: 'Abrir Atendimento', icon: 'bi-chat-dots', type: 'link', route: '/portal/helpdesk/new' },
            { label: 'Meus Atendimentos', icon: 'bi-chat-left', type: 'link', route: '/portal/helpdesk/mine' },
            { label: 'Histórico', icon: 'bi-clock-history', type: 'link', route: '/portal/helpdesk/history' },
          ],
        },
      ],
    },
    {
      title: 'Empresa',
      items: [
        {
          label: 'Comunicação',
          icon: 'bi-megaphone',
          type: 'group',
          children: [
            { label: 'Comunicados', icon: 'bi-bell', type: 'link', route: '/portal/communication/announcements' },
            { label: 'Notícias', icon: 'bi-newspaper', type: 'link', route: '/portal/communication/news-list' },
            { label: 'Eventos', icon: 'bi-calendar-event', type: 'link', route: '/portal/communication/events' },
            { label: 'Anúncios', icon: 'bi-megaphone', type: 'link', route: '/portal/communication/ads' },
          ],
        },
        {
          label: 'Equipa e Organização',
          icon: 'bi-people',
          type: 'group',
          children: [
            { label: 'Minha Equipa', icon: 'bi-people', type: 'link', route: '/portal/my-team' },
            { label: 'Diretório', icon: 'bi-person-lines-fill', type: 'link', route: '/portal/employee-directory' },
            { label: 'Organograma', icon: 'bi-diagram-3', type: 'link', route: '/portal/organogram' },
          ],
        },
        {
          label: 'Jurídico',
          icon: 'bi-shield',
          type: 'group',
          children: [
            { label: 'Processos Disciplinares', icon: 'bi-file-earmark-x', type: 'link', route: '/portal/legal/disciplinary' },


          ],
        },
      ],
    },
  ];

  constructor(private router: Router) {}

  goHome() { this.router.navigate(['/home']); }

  onCloseMobile() {
    this.closeMobile.emit();
  }

  onToggleCollapse() {
    this.collapsed = !this.collapsed;
    this.toggleCollapse.emit();
  }

  toggleMenu(label: string) {
    this.expandedMenus[label] = !this.expandedMenus[label];
  }

  toggleUserMenu(event: Event) {
    event.stopPropagation();
    this.userMenuOpen = !this.userMenuOpen;
  }

  onSearchChange() {
    if (this.searchTerm.trim()) {
      this.menuSections.forEach(section => {
        section.items.forEach(item => {
          if (item.type === 'group') {
            const match = item.label.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
              item.children?.some(child => child.label.toLowerCase().includes(this.searchTerm.toLowerCase()));
            if (match) {
              this.expandedMenus[item.label] = true;
            }
          }
        });
      });
    }
  }

  clearSearch() {
    this.searchTerm = '';
    this.expandedMenus = {};
  }

  isVisible(item: MenuItem): boolean {
    if (!this.searchTerm.trim()) return true;
    const term = this.searchTerm.toLowerCase();
    if (item.type === 'link') {
      return item.label.toLowerCase().includes(term);
    } else {
      return item.label.toLowerCase().includes(term) ||
        (item.children?.some(child => child.label.toLowerCase().includes(term)) ?? false);
    }
  }

  hasVisibleItems(section: { title: string; items: MenuItem[] }): boolean {
    return section.items.some(item => this.isVisible(item));
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event) {
    const target = event.target as HTMLElement;
    if (!target.closest('.portal-sidebar') && !target.closest('.kooli-hamburger')) {
      if (this.mobileOpen) this.onCloseMobile();
      if (this.userMenuOpen) this.userMenuOpen = false;
    }
  }
}



