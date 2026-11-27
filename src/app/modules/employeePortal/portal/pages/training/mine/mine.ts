import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TrainingService } from '../../../../core/services/training.service';
import { TrainingEnrollment } from '../../../../core/models/training.model';

@Component({
  selector: 'app-training-mine',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './mine.html',
  styleUrls: ['./mine.scss']
})
export class TrainingMine implements OnInit {
  enrollments: TrainingEnrollment[] = [];
  filtered: TrainingEnrollment[] = [];
  loading = true;
  viewMode: 'list' | 'grid' = 'grid';
  activeFilter: 'all' | 'in-progress' | 'completed' | 'enrolled' = 'all';

  constructor(private service: TrainingService) { }

  ngOnInit(): void {
    this.service.getMyTrainings().subscribe(data => {
      this.enrollments = data;
      this.applyFilter();
      this.loading = false;
    });
  }

  setView(v: 'list' | 'grid'): void { this.viewMode = v; }
  setFilter(f: typeof this.activeFilter): void { this.activeFilter = f; this.applyFilter(); }

  applyFilter(): void {
    this.filtered = this.activeFilter === 'all' ? this.enrollments : this.enrollments.filter(e => e.status === this.activeFilter);
  }

  countByStatus(s: string): number { return this.enrollments.filter(e => e.status === s).length; }

  get totalHours(): number { return this.filtered.reduce((sum, e) => sum + e.durationHours, 0); }
  get completedHours(): number { return this.enrollments.filter(e => e.status === 'completed').reduce((sum, e) => sum + e.durationHours, 0); }

  formatDate(d: Date): string { return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' }); }

  getCategoryLabel(c: string): string { const m: any = { technical: 'Técnico', 'soft-skills': 'Soft Skills', leadership: 'Liderança', compliance: 'Compliance', language: 'Idioma', other: 'Outro' }; return m[c] || c; }
  getCategoryIcon(c: string): string { const m: any = { technical: 'fa-code', 'soft-skills': 'fa-comments', leadership: 'fa-users', compliance: 'fa-shield-alt', language: 'fa-language', other: 'fa-book' }; return m[c] || 'fa-book'; }
  getStatusLabel(s: string): string { const m: any = { enrolled: 'Inscrito', 'in-progress': 'Em curso', completed: 'Concluída', failed: 'Reprovado', cancelled: 'Cancelada' }; return m[s] || s; }
  getStatusIcon(s: string): string { const m: any = { enrolled: 'fa-bookmark', 'in-progress': 'fa-spinner', completed: 'fa-check-circle', failed: 'fa-times-circle', cancelled: 'fa-ban' }; return m[s] || 'fa-circle'; }
}