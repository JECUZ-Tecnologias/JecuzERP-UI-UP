import { Component, EventEmitter, Output } from '@angular/core';

import {
  ReactiveFormsModule,
  FormGroup,
  FormBuilder,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'movement-modal',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './movement-modal.html',
  styleUrls: ['./movement-modal.scss'],
})
export class MovementModalComponent {
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<any>();

  form: FormGroup;

  movementTypes = [
    'Promoção',
    'Transferência',
    'Demissão',
    'Alteração Contratual',
  ];

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      type: ['', Validators.required],
      date: ['', Validators.required],
      description: ['', [Validators.required, Validators.minLength(5)]],
    });
  }

  submit() {
    if (this.form.invalid) return;
    this.save.emit(this.form.value);
  }

  onClose() {
    this.close.emit();
  }
}
