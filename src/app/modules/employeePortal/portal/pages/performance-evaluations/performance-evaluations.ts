import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { EvaluationService } from '../../../core/services/evaluation.service';
import { Evaluation, EvaluationSummary } from '../../../core/models/evaluation.model';

@Component({
  selector: 'app-performance-evaluations',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './performance-evaluations.html',
  styleUrls: ['./performance-evaluations.scss']
})
export class PerformanceEvaluations implements OnInit {
  evaluations: Evaluation[] = [];
  summary!: EvaluationSummary;
  loading = true;
  selectedEvaluation: Evaluation | null = null;

  constructor(private service: EvaluationService) { }

  ngOnInit(): void {
    this.service.getSummary().subscribe(s => this.summary = s);
    this.service.getEvaluations().subscribe(e => {
      this.evaluations = e;
      this.loading = false;
    });
  }

  openDetail(e: Evaluation): void { this.selectedEvaluation = e; }
  closeDetail(): void { this.selectedEvaluation = null; }

  getYear(e: Evaluation): number { return e.year; }

  formatDate(d: Date): string {
    return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'long', year: 'numeric' });
  }

  getStatusLabel(s: string): string {
    const m: any = {
      'pending': 'Pendente', 'self-evaluation': 'Autoavaliação',
      'manager-review': 'Avaliação do Gestor', 'calibration': 'Calibração',
      'completed': 'Concluída', 'acknowledged': 'Reconhecida'
    };
    return m[s] || s;
  }
  getStatusIcon(s: string): string {
    const m: any = {
      'pending': 'fa-clock', 'self-evaluation': 'fa-user-edit',
      'manager-review': 'fa-user-tie', 'calibration': 'fa-balance-scale',
      'completed': 'fa-check-circle', 'acknowledged': 'fa-check-double'
    };
    return m[s] || 'fa-circle';
  }
  getTypeLabel(t: string): string {
    const m: any = { self: 'Autoavaliação', manager: 'Gestor', peers: 'Pares', subordinates: 'Subordinados', '360': '360°' };
    return m[t] || t;
  }
  getTypeIcon(t: string): string {
    const m: any = { self: 'fa-user', manager: 'fa-user-tie', peers: 'fa-users', subordinates: 'fa-user-friends', '360': 'fa-circle-notch' };
    return m[t] || 'fa-circle';
  }
  getScoreColor(score: number): string {
    if (score >= 4.5) return '#16a34a';
    if (score >= 3.5) return '#0b3ba3';
    if (score >= 2.5) return '#ea580c';
    return '#dc2626';
  }
  getScoreLabel(score: number): string {
    if (score >= 4.5) return 'Excecional';
    if (score >= 3.5) return 'Excede';
    if (score >= 2.5) return 'Cumpre';
    if (score >= 1.5) return 'A melhorar';
    return 'Insuficiente';
  }
  getPerformanceLabel(p: string): string {
    const m: any = { below: 'Abaixo', meets: 'Cumpre', exceeds: 'Excede', outstanding: 'Excecional' };
    return m[p] || p;
  }
  getPotentialLabel(p: string): string {
    const m: any = { low: 'Baixo', medium: 'Médio', high: 'Alto', star: 'Estrela' };
    return m[p] || p;
  }
  getCategoryLabel(c: string): string {
    const m: any = { technical: 'Técnica', behavioral: 'Comportamental', leadership: 'Liderança', results: 'Resultados' };
    return m[c] || c;
  }
}