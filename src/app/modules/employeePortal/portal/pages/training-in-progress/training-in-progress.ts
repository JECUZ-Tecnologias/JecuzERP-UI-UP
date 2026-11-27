import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TrainingService } from '../../../core/services/training.service';
import { TrainingEnrollment } from '../../../core/models/training.model';

@Component({
  selector: 'app-training-in-progress',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './training-in-progress.html',
  styleUrls: ['./training-in-progress.scss']
})
export class TrainingInProgress implements OnInit {
  enrollments: TrainingEnrollment[] = [];
  loading = true;

  constructor(private service: TrainingService) { }

  ngOnInit(): void {
    this.service.getInProgress().subscribe(data => {
      this.enrollments = data;
      this.loading = false;
    });
  }

  get overallProgress(): number {
    if (!this.enrollments.length) return 0;
    return Math.round(this.enrollments.reduce((s, e) => s + e.progressPercent, 0) / this.enrollments.length);
  }

  get totalHours(): number { return this.enrollments.reduce((s, e) => s + e.durationHours, 0); }
  get remainingHours(): number {
    return Math.round(this.enrollments.reduce((s, e) => s + (e.durationHours * (100 - e.progressPercent) / 100), 0));
  }

  formatDate(d: Date): string { return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' }); }
  getCategoryLabel(c: string): string { const m: any = { technical: 'Técnico', 'soft-skills': 'Soft Skills', leadership: 'Liderança', compliance: 'Compliance', language: 'Idioma', other: 'Outro' }; return m[c] || c; }
  getCategoryIcon(c: string): string { const m: any = { technical: 'fa-code', 'soft-skills': 'fa-comments', leadership: 'fa-users', compliance: 'fa-shield-alt', language: 'fa-language', other: 'fa-book' }; return m[c] || 'fa-book'; }
  getStatusLabel(s: string): string { const m: any = { enrolled: 'Inscrito', 'in-progress': 'Em curso' }; return m[s] || s; }
  getProgressColor(p: number): string { return p >= 75 ? '#16a34a' : p >= 40 ? '#0b3ba3' : '#ea580c'; }
}