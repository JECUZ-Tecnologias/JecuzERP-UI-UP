import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TrainingService } from '../../../core/services/training.service';
import { TrainingEnrollment } from '../../../core/models/training.model';

@Component({
  selector: 'app-training-completed',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './training-completed.html',
  styleUrls: ['./training-completed.scss']
})
export class TrainingCompleted implements OnInit {
  enrollments: TrainingEnrollment[] = [];
  loading = true;

  constructor(private service: TrainingService) { }

  ngOnInit(): void {
    this.service.getCompleted().subscribe(data => {
      this.enrollments = data;
      this.loading = false;
    });
  }

  get totalHours(): number { return this.enrollments.reduce((s, e) => s + e.durationHours, 0); }
  get averageGrade(): number {
    const withGrades = this.enrollments.filter(e => e.grade);
    if (!withGrades.length) return 0;
    return Math.round((withGrades.reduce((s, e) => s + (e.grade || 0), 0) / withGrades.length) * 10) / 10;
  }
  get bestGrade(): number { return Math.max(...this.enrollments.map(e => e.grade || 0), 0); }

  formatDate(d: Date): string { return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'long', year: 'numeric' }); }
  getCategoryLabel(c: string): string { const m: any = { technical: 'Técnico', 'soft-skills': 'Soft Skills', leadership: 'Liderança', compliance: 'Compliance', language: 'Idioma', other: 'Outro' }; return m[c] || c; }
  getCategoryIcon(c: string): string { const m: any = { technical: 'fa-code', 'soft-skills': 'fa-comments', leadership: 'fa-users', compliance: 'fa-shield-alt', language: 'fa-language', other: 'fa-book' }; return m[c] || 'fa-book'; }
  getGradeColor(g: number): string { return g >= 17 ? '#16a34a' : g >= 14 ? '#0b3ba3' : '#ea580c'; }
}