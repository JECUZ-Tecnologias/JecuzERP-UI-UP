import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TrainingService } from '../../../../core/services/training.service';
import { DevelopmentPlan, DevelopmentGoal, TrainingCourse } from '../../../../core/models/training.model';

@Component({
  selector: 'app-training-development-plan',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './development-plan.html',
  styleUrls: ['./development-plan.scss']
})
export class TrainingDevelopmentPlan implements OnInit {
  plan!: DevelopmentPlan;
  courses: TrainingCourse[] = [];
  loading = true;
  toast: { type: 'success' | 'error'; message: string } | null = null;
  private toastTimer: any = null;

  editMode = false;
  editModel = { careerObjective: '', strengths: '', areasToImprove: '' };
  saving = false;

  constructor(private service: TrainingService, private router: Router) { }

  ngOnInit(): void {
    this.service.getDevelopmentPlan().subscribe(p => {
      this.plan = p;
      this.editModel = {
        careerObjective: p.careerObjective,
        strengths: p.strengths,
        areasToImprove: p.areasToImprove
      };
      this.loading = false;
    });
    this.service.getCatalog().subscribe(c => this.courses = c);
  }

  startEdit(): void {
    this.editMode = true;
    this.editModel = {
      careerObjective: this.plan.careerObjective,
      strengths: this.plan.strengths,
      areasToImprove: this.plan.areasToImprove
    };
  }

  cancelEdit(): void { this.editMode = false; }

  saveEdit(): void {
    if (!this.editModel.careerObjective.trim() || !this.editModel.strengths.trim() || !this.editModel.areasToImprove.trim()) {
      this.showToast('error', 'Preencha todos os campos do plano.');
      return;
    }
    this.saving = true;
    this.service.updatePlanInfo(this.editModel).subscribe(res => {
      this.saving = false;
      if (res.success) {
        this.editMode = false;
        this.showToast('success', 'Plano atualizado com sucesso!');
      }
    });
  }

  // Navegação em vez de modal
  goToNewGoal(): void { this.router.navigate(['/portal/training/goal/new']); }
  goToEditGoal(g: DevelopmentGoal): void { this.router.navigate(['/portal/training/goal', g.id, 'edit']); }

  deleteGoal(g: DevelopmentGoal): void {
    if (confirm('Remover o objetivo "' + g.title + '"?')) {
      this.service.deleteGoal(g.id).subscribe(res => this.showToast(res.success ? 'success' : 'error', res.message));
    }
  }

  get completedGoals(): number { return this.plan?.goals.filter(g => g.status === 'completed').length || 0; }
  get inProgressGoals(): number { return this.plan?.goals.filter(g => g.status === 'in-progress').length || 0; }
  get overallProgress(): number {
    if (!this.plan?.goals.length) return 0;
    return Math.round(this.plan.goals.reduce((s, g) => s + g.progressPercent, 0) / this.plan.goals.length);
  }

  formatDate(d: Date): string { return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' }); }
  getPriorityLabel(p: string): string { const m: any = { low: 'Baixa', medium: 'Média', high: 'Alta' }; return m[p] || p; }
  getStatusLabel(s: string): string { const m: any = { pending: 'Pendente', 'in-progress': 'Em progresso', completed: 'Concluído', cancelled: 'Cancelado' }; return m[s] || s; }
  getStatusIcon(s: string): string { const m: any = { pending: 'fa-clock', 'in-progress': 'fa-spinner', completed: 'fa-check-circle', cancelled: 'fa-ban' }; return m[s] || 'fa-circle'; }
  getCategoryIcon(c: string): string { const m: any = { technical: 'fa-code', 'soft-skills': 'fa-comments', leadership: 'fa-users', compliance: 'fa-shield-alt', language: 'fa-language', other: 'fa-book' }; return m[c] || 'fa-book'; }
  isOverdue(g: DevelopmentGoal): boolean { return g.status !== 'completed' && new Date(g.targetDate) < new Date(); }

  showToast(type: 'success' | 'error', message: string): void {
    this.toast = { type, message };
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toast = null, 4000);
  }
  dismissToast(): void { if (this.toastTimer) clearTimeout(this.toastTimer); this.toast = null; }
}