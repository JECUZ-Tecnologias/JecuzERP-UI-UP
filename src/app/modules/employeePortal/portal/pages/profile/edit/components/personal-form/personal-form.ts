import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { EditPersonalForm, EditPersonalFormResult } from '../../../../../../core/models/edit-personal-form.model';

@Component({
  selector: 'app-personal-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './personal-form.html',
  styleUrls: ['./personal-form.scss']
})
export class PersonalForm implements OnInit {

  @Input() initialData?: Partial<EditPersonalForm>;
  @Input() initialPhotoUrl = 'https://randomuser.me/api/portraits/men/32.jpg';
  @Output() saved = new EventEmitter<EditPersonalFormResult>();
  @Output() cancelled = new EventEmitter<void>();

  form!: FormGroup;
  submitted = false;

  // Gestão da imagem
  photoPreview: string | null = null;
  photoFile: File | null = null;
  photoError = '';
  photoRemoved = false;

  nationalities = ['Angolana', 'Portuguesa', 'Brasileira', 'Cabo-verdiana', 'Outra'];
  maritalStatuses = ['Solteiro(a)', 'Casado(a)', 'Divorciado(a)', 'Viúvo(a)', 'União de facto'];

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.photoPreview = this.initialPhotoUrl;

    this.form = this.fb.group({
      firstName: [this.initialData?.firstName || '', [Validators.required, Validators.minLength(2)]],
      lastName: [this.initialData?.lastName || '', [Validators.required, Validators.minLength(2)]],
      birthDate: [this.initialData?.birthDate || '', Validators.required],
      gender: [this.initialData?.gender || 'male', Validators.required],
      nationality: [this.initialData?.nationality || 'Angolana', Validators.required],
      maritalStatus: [this.initialData?.maritalStatus || 'Solteiro(a)', Validators.required],
      phone: [this.initialData?.phone || '', [Validators.required, Validators.pattern(/^\+?[0-9\s\-()]{9,20}$/)]],
      email: [this.initialData?.email || '', [Validators.required, Validators.email]],
      street: [this.initialData?.street || '', Validators.required],
      number: [this.initialData?.number || '', Validators.required],
      neighborhood: [this.initialData?.neighborhood || ''],
      city: [this.initialData?.city || '', Validators.required],
      province: [this.initialData?.province || '', Validators.required],
      country: [this.initialData?.country || 'Angola', Validators.required],
      postalCode: [this.initialData?.postalCode || '']
    });
  }

  get f() { return this.form.controls; }

  // ===== Gestão de imagem =====
  onPhotoSelected(event: Event): void {
    this.photoError = '';
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    const file = input.files[0];

    // Validações
    const maxSize = 5 * 1024 * 1024; // 5 MB
    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'];

    if (!allowedTypes.includes(file.type)) {
      this.photoError = 'Formato inválido. Use JPG, PNG ou WEBP.';
      input.value = '';
      return;
    }
    if (file.size > maxSize) {
      this.photoError = 'Ficheiro demasiado grande. Máximo 5 MB.';
      input.value = '';
      return;
    }

    this.photoFile = file;
    this.photoRemoved = false;

    // Preview
    const reader = new FileReader();
    reader.onload = (e) => {
      this.photoPreview = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  }

  removePhoto(): void {
    this.photoFile = null;
    this.photoPreview = null;
    this.photoRemoved = true;
    this.photoError = '';
  }

  resetPhoto(): void {
    this.photoFile = null;
    this.photoRemoved = false;
    this.photoPreview = this.initialPhotoUrl;
    this.photoError = '';
  }

  isInvalid(field: string): boolean {
    const control = this.form.get(field);
    return !!control && control.invalid && (control.touched || this.submitted);
  }

  onSubmit(): void {
    this.submitted = true;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.saved.emit({ success: false, message: 'Corrija os campos assinalados.' });
      return;
    }

    const payload: any = { ...this.form.value };
    payload.photoChanged = !!this.photoFile || this.photoRemoved;
    payload.photoFile = this.photoFile;
    payload.photoRemoved = this.photoRemoved;

    this.saved.emit({
      success: true,
      data: payload,
      message: 'Dados pessoais guardados com sucesso.'
    });
  }

  onCancel(): void {
    this.cancelled.emit();
  }

  resetForm(): void {
    this.form.reset(this.initialData || {});
    this.submitted = false;
    this.resetPhoto();
  }
}