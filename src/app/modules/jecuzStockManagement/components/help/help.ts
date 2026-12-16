import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

interface HelpArticle {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: string;
  views: number;
  helpful: number;
}

@Component({
  selector: 'app-help',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './help.html',
  styleUrls: ['./help.scss']
})
export class Help {
  searchTerm: string = '';
  selectedCategory: string = 'all';

  categories = [
    { value: 'all', label: 'Todos', icon: 'bi bi-grid' },
    { value: 'primeiros-passos', label: 'Primeiros Passos', icon: 'bi bi-rocket' },
    { value: 'produtos', label: 'Produtos', icon: 'bi bi-box' },
    { value: 'movimentos', label: 'Movimentos', icon: 'bi bi-arrow-left-right' },
    { value: 'relatorios', label: 'Relat�rios', icon: 'bi bi-graph-up' },
    { value: 'utilizadores', label: 'Utilizadores', icon: 'bi bi-people' }
  ];

  articles: HelpArticle[] = [
    {
      id: '1',
      title: 'Primeiros passos no Stock Manager',
      description: 'Aprenda como configurar e come�ar a usar o sistema de gest�o de stock.',
      category: 'primeiros-passos',
      icon: 'bi bi-rocket',
      views: 1250,
      helpful: 342
    },
    {
      id: '2',
      title: 'Como cadastrar um novo produto',
      description: 'Guia passo a passo para cadastrar produtos no sistema.',
      category: 'produtos',
      icon: 'bi bi-box',
      views: 890,
      helpful: 234
    },
    {
      id: '3',
      title: 'Gerenciando armaz�ns',
      description: 'Saiba como criar e gerenciar m�ltiplos armaz�ns.',
      category: 'primeiros-passos',
      icon: 'bi bi-building',
      views: 567,
      helpful: 156
    },
    {
      id: '4',
      title: 'Registrar entrada de stock',
      description: 'Como registrar a entrada de produtos no estoque.',
      category: 'movimentos',
      icon: 'bi bi-arrow-down-circle',
      views: 723,
      helpful: 198
    },
    {
      id: '5',
      title: 'Registrar sa�da de stock',
      description: 'Como registrar a sa�da de produtos do estoque.',
      category: 'movimentos',
      icon: 'bi bi-arrow-up-circle',
      views: 645,
      helpful: 167
    },
    {
      id: '6',
      title: 'Gerar relat�rios personalizados',
      description: 'Aprenda a criar relat�rios customizados para an�lise de dados.',
      category: 'relatorios',
      icon: 'bi bi-graph-up',
      views: 432,
      helpful: 98
    }
  ];

  filteredArticles: HelpArticle[] = [...this.articles];

  constructor() {
    this.applyFilters();
  }

  applyFilters(): void {
    let filtered = [...this.articles];

    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(a =>
        a.title.toLowerCase().includes(term) ||
        a.description.toLowerCase().includes(term)
      );
    }

    if (this.selectedCategory !== 'all') {
      filtered = filtered.filter(a => a.category === this.selectedCategory);
    }

    this.filteredArticles = filtered;
  }

  resetFilters(): void {
    this.searchTerm = '';
    this.selectedCategory = 'all';
    this.applyFilters();
  }

  markHelpful(article: HelpArticle): void {
    article.helpful++;
    alert('Obrigado pelo feedback!');
  }
}



