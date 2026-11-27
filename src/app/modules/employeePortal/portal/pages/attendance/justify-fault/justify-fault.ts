import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AttendanceService } from '../../../../core/services/attendance.service';
import { Fault } from '../../../../core/models/attendance.model';

@Component({
  selector: 'app-justify-fault',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './justify-fault.html',
  styleUrls: ['./justify-fault.scss']
})
export class JustifyFault implements OnInit {

  form!: FormGroup;
  pendingFaults: Fault[] = [];
  justifiedFaults: Fault[] = [];
  selectedFault: Fault | null = null;
  loading = true;
  submitting = false;
  submitted = false;
  uploadedFileName = '';
  toast: { type: 'success' | 'error'; message: string } | null = null;
  private toastTimer: any = null;

  justificationTypes = [
    { value: 'medical', label: 'Consulta médica / Doença', icon: 'fa-notes-medical' },
    { value: 'family', label: 'Motivo familiar', icon: 'fa-home' },
    { value: 'transport', label: 'Problema de transporte', icon: 'fa-car' },
    { value: 'traffic', label: 'Trânsito intenso', icon: 'fa-traffic-light' },
    { value: 'personal', label: 'Assunto pessoal', icon: 'fa-user' },
    { value: 'other', label: 'Outro', icon: 'fa-ellipsis-h' }
  ];

  constructor(
    private fb: FormBuilder,
    private service: AttendanceService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      faultId: [null, Validators.required],
      justificationType: ['', Validators.required],
      reason: ['', [Validators.required, Validators.minLength(20), Validators.maxLength(500)]],
      proofAttached: [false]
    });

    this.service.getFaults().subscribe(data => {
      this.pendingFaults = data.filter(f => f.status === 'pending');
      this.justifiedFaults = data.filter(f => f.status === 'justified');
      this.loading = false;
    });

    // Reset do motivo quando muda a falta selecionada
    this.form.get('faultId')?.valueChanges.subscribe(id => {
      this.selectedFault = this.pendingFaults.find(f => f.id === +id) || null;
    });
  }

  get f() { return this.form.controls; }

  isInvalid(field: string): boolean {
    const control = this.form.get(field);
    return !!control && control.invalid && (control.touched || this.submitted);
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.uploadedFileName = input.files[0].name;
      this.form.patchValue({ proofAttached: true });
    }
  }

  removeProof(): void {
    this.uploadedFileName = '';
    this.form.patchValue({ proofAttached: false });
  }

  onSubmit(): void {
    this.submitted = true;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.showToast('error', 'Preencha todos os campos obrigatórios.');
      return;
    }

    this.submitting = true;

    // Simular envio (num cenário real seria uma chamada HTTP)
    setTimeout(() => {
      this.submitting = false;
      this.showToast('success', 'Justificação submetida com sucesso! Será analisada pelo RH.');
      setTimeout(() => this.router.navigate(['/portal/attendance/my-faults']), 1500);
    }, 800);
  }

  onCancel(): void {
    this.router.navigate(['/portal/attendance/my-faults']);
  }

  private showToast(type: 'success' | 'error', message: string): void {
    this.toast = { type, message };
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toast = null, 4000);
  }

  dismissToast(): void {
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toast = null;
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('pt-PT', {
      weekday: 'long', day: '2-digit', month: 'long', year: 'numeric'
    });
  }

  formatMinutes(mins: number): string {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    if (h === 0) return m + ' min';
    if (m === 0) return h + 'h';
    return h + 'h ' + m + 'm';
  }

  getTypeLabel(type: string): string {
    const map: any = { delay: 'Atraso', 'early-exit': 'Saída antecipada', 'full-absence': 'Falta completa' };
    return map[type] || type;
  }

  getTypeIcon(type: string): string {
    const map: any = { delay: 'fa-hourglass-half', 'early-exit': 'fa-sign-out-alt', 'full-absence': 'fa-user-times' };
    return map[type] || 'fa-circle';
  }

  getCharCount(): number {
    return this.form.get('reason')?.value?.length || 0;
  }
}