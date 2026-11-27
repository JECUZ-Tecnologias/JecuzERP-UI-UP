import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { RequestService } from '../../../../core/services/request.service';
import { RequestTypeOption, RequestType, RequestAttachment, RequestPriority } from '../../../../core/models/request.model';

@Component({
  selector: 'app-requests-new',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule],
  templateUrl: './new.html',
  styleUrls: ['./new.scss']
})
export class RequestsNew implements OnInit {
  form!: FormGroup;
  loading = true;
  submitting = false;
  submitted = false;
  toast: { type: 'success' | 'error'; message: string } | null = null;
  private toastTimer: any = null;

  requestTypes: RequestTypeOption[] = [];
  filteredTypes: RequestTypeOption[] = [];
  selectedType: RequestTypeOption | null = null;
  searchType = '';
  step: 1 | 2 = 1;
  attachments: RequestAttachment[] = [];

  priorities: { value: RequestPriority; label: string; color: string; icon: string }[] = [
    { value: 'low',    label: 'Baixa',   color: '#64748b', icon: 'fa-arrow-down' },
    { value: 'medium', label: 'Média',   color: '#0b3ba3', icon: 'fa-equals' },
    { value: 'high',   label: 'Alta',    color: '#ea580c', icon: 'fa-arrow-up' },
    { value: 'urgent', label: 'Urgente', color: '#dc2626', icon: 'fa-exclamation-triangle' }
  ];

  constructor(private fb: FormBuilder, private router: Router, private service: RequestService) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      type: ['', Validators.required],
      title: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(150)]],
      description: ['', [Validators.required, Validators.minLength(20), Validators.maxLength(1000)]],
      priority: ['medium', Validators.required],
      dueDate: ['']
    });
    this.requestTypes = this.service.getRequestTypes();
    this.filteredTypes = this.requestTypes;
    this.loading = false;
  }

  get f() { return this.form.controls; }

  selectType(t: RequestTypeOption): void { this.form.patchValue({ type: t.value }); this.selectedType = t; }
  goToStep2(): void { if (!this.selectedType) return; this.step = 2; window.scrollTo({ top: 0, behavior: 'smooth' }); }
  goBack(): void { this.step = 1; }

  filterTypes(): void {
    const term = this.searchType.trim().toLowerCase();
    this.filteredTypes = !term ? this.requestTypes : this.requestTypes.filter(t =>
      t.label.toLowerCase().includes(term) || t.description.toLowerCase().includes(term));
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;
    const file = input.files[0];
    if (file.size > 5 * 1024 * 1024) {
      this.showToast('error', 'Ficheiro demasiado grande (máx 5 MB).');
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
  isInvalid(f: string): boolean { const c = this.form.get(f); return !!c && c.invalid && (c.touched || this.submitted); }
  getCharCount(f: string): number { return this.form.get(f)?.value?.length || 0; }

  onSubmit(): void {
    this.submitted = true;
    if (!this.selectedType) { this.showToast('error', 'Selecione o tipo.'); this.step = 1; return; }
    if (this.form.invalid) { this.form.markAllAsTouched(); this.showToast('error', 'Corrija os campos.'); return; }
    if (this.selectedType.requiresAttachment && this.attachments.length === 0) {
      this.showToast('error', 'Este tipo requer pelo menos 1 anexo.'); return;
    }
    this.submitting = true;
    this.service.createRequest({
      type: this.form.value.type, title: this.form.value.title,
      description: this.form.value.description, priority: this.form.value.priority,
      dueDate: this.form.value.dueDate, attachments: this.attachments
    }).subscribe(res => {
      this.submitting = false;
      if (res.success) {
        this.showToast('success', 'Pedido ' + res.reference + ' submetido!');
        setTimeout(() => this.router.navigate(['/portal/requests/ongoing']), 1500);
      } else this.showToast('error', res.message);
    });
  }

  onCancel(): void { this.router.navigate(['/portal/requests/ongoing']); }

  private showToast(type: 'success' | 'error', message: string): void {
    this.toast = { type, message };
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toast = null, 4000);
  }
}