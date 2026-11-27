import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { HelpdeskService } from '../../../../core/services/helpdesk.service';
import { CategoryOption, TicketCategory, TicketPriority, TicketAttachment } from '../../../../core/models/helpdesk.model';

@Component({
  selector: 'app-helpdesk-new',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './new.html',
  styleUrls: ['./new.scss']
})
export class HelpdeskNew implements OnInit {
  form!: FormGroup;
  loading = true;
  submitting = false;
  submitted = false;
  toast: { type: 'success' | 'error'; message: string } | null = null;
  private toastTimer: any = null;

  categories: CategoryOption[] = [];
  selectedCategory: CategoryOption | null = null;
  attachments: TicketAttachment[] = [];
  step: 1 | 2 = 1;

  priorities: { value: TicketPriority; label: string; description: string; color: string; icon: string }[] = [
    { value: 'low',    label: 'Baixa',   description: 'Questão geral ou sugestão',         color: '#64748b', icon: 'fa-arrow-down' },
    { value: 'medium', label: 'Média',   description: 'Impede tarefas mas tem alternativa', color: '#0b3ba3', icon: 'fa-equals' },
    { value: 'high',   label: 'Alta',    description: 'Impede o trabalho, precisa atenção',  color: '#ea580c', icon: 'fa-arrow-up' },
    { value: 'urgent', label: 'Urgente', description: 'Bloqueia atividade crítica',         color: '#dc2626', icon: 'fa-exclamation-triangle' }
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private service: HelpdeskService
  ) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      category: ['', Validators.required],
      subject: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(150)]],
      description: ['', [Validators.required, Validators.minLength(20), Validators.maxLength(2000)]],
      priority: ['medium', Validators.required],
      tags: ['']
    });

    this.categories = this.service.getCategories();
    this.loading = false;

    this.route.queryParamMap.subscribe(params => {
      const cat = params.get('category') as TicketCategory | null;
      if (cat) {
        const found = this.categories.find(c => c.value === cat);
        if (found) {
          this.form.patchValue({ category: cat });
          this.selectedCategory = found;
          this.step = 2;
        }
      }
    });

    this.form.get('category')?.valueChanges.subscribe((v: TicketCategory) => {
      this.selectedCategory = this.categories.find(c => c.value === v) || null;
    });
  }

  get f() { return this.form.controls; }

  selectCategory(c: CategoryOption): void {
    this.form.patchValue({ category: c.value });
    this.selectedCategory = c;
  }

  goToStep2(): void {
    if (!this.selectedCategory) {
      this.showToast('error', 'Selecione uma categoria.');
      return;
    }
    this.step = 2;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  goBack(): void { this.step = 1; }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;
    const file = input.files[0];
    if (file.size > 5 * 1024 * 1024) {
      this.showToast('error', 'Ficheiro demasiado grande (máx 5 MB).');
      input.value = ''; return;
    }
    if (this.attachments.length >= 5) {
      this.showToast('error', 'Máximo 5 ficheiros.');
      input.value = ''; return;
    }
    this.attachments.push({ id: Date.now(), name: file.name, size: file.size, type: file.type });
    input.value = '';
  }

  removeAttachment(id: number): void { this.attachments = this.attachments.filter(a => a.id !== id); }
  formatFileSize(b: number): string {
    if (b < 1024) return b + ' B';
    if (b < 1024 * 1024) return (b / 1024).toFixed(1) + ' KB';
    return (b / 1024 / 1024).toFixed(2) + ' MB';
  }

  isInvalid(f: string): boolean {
    const c = this.form.get(f);
    return !!c && c.invalid && (c.touched || this.submitted);
  }
  getCharCount(f: string): number { return this.form.get(f)?.value?.length || 0; }

  onSubmit(): void {
    this.submitted = true;
    if (!this.selectedCategory) { this.showToast('error', 'Selecione a categoria.'); this.step = 1; return; }
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.showToast('error', 'Corrija os campos assinalados.');
      return;
    }
    this.submitting = true;
    const tags = this.form.value.tags ? this.form.value.tags.split(',').map((t: string) => t.trim()).filter((t: string) => t) : [];
    this.service.createTicket({
      category: this.form.value.category,
      subject: this.form.value.subject,
      description: this.form.value.description,
      priority: this.form.value.priority,
      attachments: this.attachments,
      tags
    }).subscribe(res => {
      this.submitting = false;
      if (res.success) {
        this.showToast('success', 'Ticket ' + res.reference + ' criado!');
        setTimeout(() => this.router.navigate(['/portal/helpdesk/mine']), 1500);
      } else {
        this.showToast('error', res.message);
      }
    });
  }

  onCancel(): void { this.router.navigate(['/portal/helpdesk']); }

  private showToast(type: 'success' | 'error', message: string): void {
    this.toast = { type, message };
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toast = null, 4000);
  }
}