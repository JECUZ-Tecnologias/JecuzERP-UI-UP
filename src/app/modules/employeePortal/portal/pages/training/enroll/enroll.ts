import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TrainingService } from '../../../../core/services/training.service';
import { TrainingCourse } from '../../../../core/models/training.model';

type PageState = 'loading' | 'not-found' | 'already-enrolled' | 'full' | 'ready';

@Component({
  selector: 'app-training-enroll',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './enroll.html',
  styleUrls: ['./enroll.scss']
})
export class TrainingEnroll implements OnInit {
  course: TrainingCourse | null = null;
  courseId!: number;
  state: PageState = 'loading';
  submitting = false;
  submitted = false;
  form!: FormGroup;
  toast: { type: 'success' | 'error'; message: string } | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private service: TrainingService
  ) {
    this.form = this.fb.group({
      motivation: ['', [Validators.required, Validators.minLength(20), Validators.maxLength(500)]],
      acknowledgeMandatory: [false]
    });
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const idRaw = params.get('courseId');
      const id = Number(idRaw);

      if (!idRaw || isNaN(id) || id <= 0) {
        this.state = 'not-found';
        return;
      }

      this.courseId = id;
      this.state = 'loading';

      this.service.getCourseById(id).subscribe({
        next: (c) => {
          if (!c) {
            this.state = 'not-found';
            return;
          }
          this.course = c;

          // Verifica se já está inscrito
          if (this.service.isEnrolled(id) || c.isEnrolled) {
            this.state = 'already-enrolled';
            return;
          }

          // Verifica se está cheio
          if (c.enrolledCount >= c.maxCapacity) {
            this.state = 'full';
            return;
          }

          // Pronto a inscrever
          this.form.patchValue({ acknowledgeMandatory: !c.mandatory });
          this.state = 'ready';
        },
        error: () => {
          this.state = 'not-found';
        }
      });
    });
  }

  get f() { return this.form.controls; }
  get isReady(): boolean { return this.state === 'ready'; }

  isInvalid(field: string): boolean {
    const c = this.form.get(field);
    return !!c && c.invalid && (c.touched || this.submitted);
  }
  getCharCount(): number { return this.form.get('motivation')?.value?.length || 0; }

  onSubmit(): void {
    if (!this.isReady) return;
    this.submitted = true;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting = true;
    this.service.enrollInCourse({
      courseId: this.courseId,
      motivation: this.form.value.motivation,
      acknowledgeMandatory: this.form.value.acknowledgeMandatory
    }).subscribe(res => {
      this.submitting = false;
      if (res.success) {
        this.toast = { type: 'success', message: 'Inscrição realizada! A redirecionar...' };
        setTimeout(() => this.router.navigate(['/portal/training/mine']), 1400);
      } else {
        this.toast = { type: 'error', message: res.message };
      }
    });
  }

  goToCatalog(): void { this.router.navigate(['/portal/training/catalog']); }
  goToMine(): void { this.router.navigate(['/portal/training/mine']); }

  formatDate(d: Date): string {
    return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' });
  }
  getCategoryLabel(c: string): string {
    const m: any = { technical: 'Técnico', 'soft-skills': 'Soft Skills', leadership: 'Liderança', compliance: 'Compliance', language: 'Idioma', other: 'Outro' };
    return m[c] || c;
  }
  getLevelLabel(l: string): string {
    const m: any = { beginner: 'Iniciante', intermediate: 'Intermédio', advanced: 'Avançado' };
    return m[l] || l;
  }
  getModalityLabel(md: string): string {
    const m: any = { online: 'Online', presential: 'Presencial', hybrid: 'Híbrido' };
    return m[md] || md;
  }
}