import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { TrainingService } from '../../../core/services/training.service';
import { TrainingCourse, TrainingCategory } from '../../../core/models/training.model';

@Component({
  selector: 'app-training-catalog',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './training-catalog.html',
  styleUrls: ['./training-catalog.scss']
})
export class TrainingCatalog implements OnInit {
  courses: TrainingCourse[] = [];
  filtered: TrainingCourse[] = [];
  loading = true;
  searchTerm = '';
  activeCategory: 'all' | TrainingCategory = 'all';
  activeLevel: 'all' | 'beginner' | 'intermediate' | 'advanced' = 'all';
  onlyAvailable = false;

  categories: { key: 'all' | TrainingCategory; label: string; icon: string }[] = [
    { key: 'all', label: 'Todas', icon: 'fa-th-large' },
    { key: 'technical', label: 'Técnico', icon: 'fa-code' },
    { key: 'soft-skills', label: 'Soft Skills', icon: 'fa-comments' },
    { key: 'leadership', label: 'Liderança', icon: 'fa-users' },
    { key: 'compliance', label: 'Compliance', icon: 'fa-shield-alt' },
    { key: 'language', label: 'Idiomas', icon: 'fa-language' }
  ];

  constructor(private service: TrainingService, private router: Router) { }

  ngOnInit(): void {
    this.service.getCatalog().subscribe(data => {
      this.courses = data;
      this.applyFilters();
      this.loading = false;
    });
  }

  applyFilters(): void {
    let list = [...this.courses];
    if (this.activeCategory !== 'all') list = list.filter(c => c.category === this.activeCategory);
    if (this.activeLevel !== 'all') list = list.filter(c => c.level === this.activeLevel);
    if (this.onlyAvailable) list = list.filter(c => c.enrolledCount < c.maxCapacity);
    if (this.searchTerm.trim()) {
      const t = this.searchTerm.toLowerCase();
      list = list.filter(c =>
        c.title.toLowerCase().includes(t) ||
        c.description.toLowerCase().includes(t) ||
        c.instructor.toLowerCase().includes(t)
      );
    }
    this.filtered = list;
  }

  setCategory(c: 'all' | TrainingCategory): void { this.activeCategory = c; this.applyFilters(); }
  setLevel(l: 'all' | 'beginner' | 'intermediate' | 'advanced'): void { this.activeLevel = l; this.applyFilters(); }
  onSearch(): void { this.applyFilters(); }
  toggleAvailable(): void { this.onlyAvailable = !this.onlyAvailable; this.applyFilters(); }

  // Navegação explícita (fallback caso o routerLink falhe)
  onEnrollClick(event: Event, c: TrainingCourse): void {
    if (c.enrolledCount >= c.maxCapacity || c.isEnrolled) {
      event.preventDefault();
      return;
    }
    // Deixa o routerLink funcionar normalmente; isto é apenas um guard
  }

  getLevelLabel(l: string): string {
    const m: any = { beginner: 'Iniciante', intermediate: 'Intermédio', advanced: 'Avançado' };
    return m[l] || l;
  }
  getModalityLabel(md: string): string {
    const m: any = { online: 'Online', presential: 'Presencial', hybrid: 'Híbrido' };
    return m[md] || md;
  }
  getModalityIcon(md: string): string {
    const m: any = { online: 'fa-laptop', presential: 'fa-building', hybrid: 'fa-exchange-alt' };
    return m[md] || 'fa-circle';
  }
  getCapacityPercent(c: TrainingCourse): number { return (c.enrolledCount / c.maxCapacity) * 100; }
  formatDate(d: Date): string { return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short' }); }
}