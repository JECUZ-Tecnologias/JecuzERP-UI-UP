import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CommunicationService } from '../../../../core/services/communication.service';
import { NewsArticle, NewsCategory } from '../../../../core/models/communication.model';

@Component({
  selector: 'app-communication-news-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './news-list.html',
  styleUrls: ['./news-list.scss']
})
export class CommunicationNewsList implements OnInit {
  news: NewsArticle[] = [];
  filtered: NewsArticle[] = [];
  featured: NewsArticle | null = null;
  loading = true;
  searchTerm = '';
  activeFilter: 'all' | NewsCategory = 'all';
  selectedArticle: NewsArticle | null = null;

  categories: { key: 'all' | NewsCategory; label: string; icon: string }[] = [
    { key: 'all',         label: 'Todas',        icon: 'fa-newspaper' },
    { key: 'company',     label: 'Empresa',      icon: 'fa-building' },
    { key: 'department',  label: 'Departamento', icon: 'fa-users' },
    { key: 'achievement', label: 'Conquistas',   icon: 'fa-trophy' },
    { key: 'culture',     label: 'Cultura',      icon: 'fa-heart' },
    { key: 'social',      label: 'Social',       icon: 'fa-glass-cheers' }
  ];

  constructor(private service: CommunicationService) { }

  ngOnInit(): void {
    this.service.getNews().subscribe(n => {
      const sorted = [...n].sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
      this.news = sorted;
      this.featured = sorted[0] || null;
      this.filtered = sorted.slice(1);
      this.loading = false;
    });
  }

  setFilter(f: 'all' | NewsCategory): void { this.activeFilter = f; this.applyFilter(); }
  onSearch(): void { this.applyFilter(); }

  applyFilter(): void {
    let list = [...this.news];
    if (this.featured) list = list.filter(a => a.id !== this.featured!.id);
    if (this.activeFilter !== 'all') list = list.filter(a => a.category === this.activeFilter);
    if (this.searchTerm.trim()) {
      const t = this.searchTerm.toLowerCase();
      list = list.filter(a => a.title.toLowerCase().includes(t) || a.excerpt.toLowerCase().includes(t));
    }
    this.filtered = list;
  }

  countByCategory(c: NewsCategory): number { return this.news.filter(a => a.category === c).length; }

  openArticle(a: NewsArticle): void { this.selectedArticle = a; }
  closeArticle(): void { this.selectedArticle = null; }

  likeArticle(a: NewsArticle, ev?: Event): void {
    if (ev) ev.stopPropagation();
    if (a.isLiked) {
      a.likes--; a.isLiked = false;
    } else {
      a.likes++; a.isLiked = true;
      this.service.likeArticle(a.id).subscribe();
    }
  }

  formatDate(d: Date): string {
    return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'long', year: 'numeric' });
  }
  getCategoryLabel(c: string): string {
    const m: any = { company: 'Empresa', department: 'Departamento', achievement: 'Conquista', culture: 'Cultura', social: 'Social' };
    return m[c] || c;
  }
  getCategoryColor(c: string): string {
    const m: any = { company: '#0b3ba3', department: '#0891b2', achievement: '#16a34a', culture: '#db2777', social: '#7c3aed' };
    return m[c] || '#64748b';
  }
}