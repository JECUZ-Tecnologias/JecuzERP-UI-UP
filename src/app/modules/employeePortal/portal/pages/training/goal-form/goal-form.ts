import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TrainingService } from '../../../../core/services/training.service';
import { DevelopmentGoal, TrainingCourse, TrainingCategory, GoalPriority } from '../../../../core/models/training.model';

@Component({
  selector: 'app-training-goal-form',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './goal-form.html',
  styleUrls: ['./goal-form.scss']
})
export class TrainingGoalForm implements OnInit {
  form!: FormGroup;
  goalId: number | null = null;
  existingGoal: DevelopmentGoal | null = null;
  courses: TrainingCourse[] = [];
  loading = true;
  submitting = false;
  submitted = false;
  toast: { type: 'success' | 'error'; message: string } | null = null;

  priorities: { value: GoalPriority; label: string; color: string }[] = [
    { value: 'low', label: 'Baixa', color: '#64748b' },
    { value: 'medium', label: 'Média', color: '#ea580c' },
    { value: 'high', label: 'Alta', color: '#dc2626' }
  ];

  categories: { value: TrainingCategory; label: string }[] = [
    { value: 'technical', label: 'Técnico' },
    { value: 'soft-skills', label: 'Soft Skills' },
    { value: 'leadership', label: 'Liderança' },
    { value: 'compliance', label: 'Compliance' },
    { value: 'language', label: 'Idioma' },
    { value: 'other', label: 'Outro' }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private service: TrainingService
  ) {
    this.form = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(120)]],
      description: ['', [Validators.required, Validators.minLength(20), Validators.maxLength(500)]],
      priority: ['medium', Validators.required],
      category: ['technical', Validators.required],
      targetDate: ['', Validators.required],
      trainingCourseId: [null]
    });
  }

  ngOnInit(): void {
    this.service.getCatalog().subscribe(c => this.courses = c);

    this.route.paramMap.subscribe(params => {
      const idParam = params.get('id');
      if (idParam) {
        this.goalId = Number(idParam);
        this.service.getGoalById(this.goalId).subscribe({
          next: (g) => {
            if (!g) { this.loading = false; return; }
            this.existingGoal = g;
            this.form.patchValue({
              title: g.title,
              description: g.description,
              priority: g.priority,
              category: g.category,
              targetDate: this.toInputDate(g.targetDate),
              trainingCourseId: g.trainingCourseId || null
            });
            this.loading = false;
          },
          error: () => { this.loading = false; }
        });
      } else {
        this.goalId = null;
        this.loading = false;
      }
    });
  }

  get isEdit(): boolean { return this.goalId !== null; }
  get f() { return this.form.controls; }

  isInvalid(field: string): boolean {
    const c = this.form.get(field);
    return !!c && c.invalid && (c.touched || this.submitted);
  }
  getCharCount(field: string): number { return this.form.get(field)?.value?.length || 0; }

  onSubmit(): void {
    this.submitted = true;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.toast = { type: 'error', message: 'Corrija os campos assinalados.' };
      return;
    }
    this.submitting = true;
    const obs$ = this.isEdit
      ? this.service.updateGoal(this.goalId!, this.form.value)
      : this.service.addGoal(this.form.value);
    obs$.subscribe(res => {
      this.submitting = false;
      if (res.success) {
        this.toast = { type: 'success', message: res.message };
        setTimeout(() => this.router.navigate(['/portal/training/development-plan']), 1200);
      } else {
        this.toast = { type: 'error', message: res.message };
      }
    });
  }

  onCancel(): void { this.router.navigate(['/portal/training/development-plan']); }

  private toInputDate(d: Date): string {
    const date = new Date(d);
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }
}