import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { EvaluationService } from '../../../../core/services/evaluation.service';
import { Objective, ObjectivesSummary } from '../../../../core/models/evaluation.model';

@Component({
  selector: 'app-evaluations-objectives',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './objectives.html',
  styleUrls: ['./objectives.scss']
})
export class EvaluationsObjectives implements OnInit {
  objectives: Objective[] = [];
  filtered: Objective[] = [];
  summary!: ObjectivesSummary;
  loading = true;
  activeFilter: 'all' | 'in-progress' | 'completed' | 'at-risk' = 'all';
  viewMode: 'grid' | 'list' = 'grid';
  toast: { type: 'success' | 'error'; message: string } | null = null;
  private toastTimer: any = null;

  constructor(private service: EvaluationService) { }

  ngOnInit(): void {
    this.service.getObjectives().subscribe(o => { this.objectives = o; this.applyFilter(); this.loading = false; });
    this.service.getObjectivesSummary().subscribe(s => this.summary = s);
  }

  setFilter(f: typeof this.activeFilter): void { this.activeFilter = f; this.applyFilter(); }
  setView(m: 'grid' | 'list'): void { this.viewMode = m; }

  applyFilter(): void {
    this.filtered = this.activeFilter === 'all'
      ? this.objectives
      : this.objectives.filter(o => o.status === this.activeFilter);
  }

  countByStatus(s: string): number { return this.objectives.filter(o => o.status === s).length; }

  formatDate(d: Date): string { return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' }); }

  getDaysLeft(d: Date): number { return Math.ceil((new Date(d).getTime() - Date.now()) / (1000 * 60 * 60 * 24)); }
  isOverdue(o: Objective): boolean { return o.status !== 'completed' && new Date(o.targetDate) < new Date(); }

  getPriorityLabel(p: string): string { const m: any = { low: 'Baixa', medium: 'Média', high: 'Alta', critical: 'Crítica' }; return m[p] || p; }
  getStatusLabel(s: string): string { const m: any = { pending: 'Pendente', 'in-progress': 'Em progresso', completed: 'Concluído', 'at-risk': 'Em risco', cancelled: 'Cancelado' }; return m[s] || s; }
  getStatusIcon(s: string): string { const m: any = { pending: 'fa-clock', 'in-progress': 'fa-spinner', completed: 'fa-check-circle', 'at-risk': 'fa-exclamation-triangle', cancelled: 'fa-ban' }; return m[s] || 'fa-circle'; }
  getCategoryIcon(c: string): string { const m: any = { business: 'fa-briefcase', personal: 'fa-user', team: 'fa-users', strategic: 'fa-chess' }; return m[c] || 'fa-circle'; }
  getCategoryLabel(c: string): string { const m: any = { business: 'Negócio', personal: 'Pessoal', team: 'Equipa', strategic: 'Estratégico' }; return m[c] || c; }
  getKrStatusIcon(s: string): string { const m: any = { 'on-track': 'fa-check-circle', 'at-risk': 'fa-exclamation-triangle', 'off-track': 'fa-times-circle', completed: 'fa-check-double' }; return m[s] || 'fa-circle'; }
  getProgressColor(p: number): string { return p >= 75 ? '#16a34a' : p >= 50 ? '#0b3ba3' : p >= 25 ? '#ea580c' : '#dc2626'; }
}