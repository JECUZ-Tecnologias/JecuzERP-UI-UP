import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-deductions',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './deductions.html',
  styleUrls: ['./deductions.scss'],
})
export class Deductions {
  public deductionsForm: FormGroup;

  // Opções para preenchimento dos seletores (Dropdowns)
  public socialSecurityOptions = [
    { value: '3', label: '3%' },
    { value: '5', label: '5%' },
    { value: '7', label: '7%' },
  ];

  public irtOptions = [
    { value: '10', label: '10%' },
    { value: '15', label: '15%' },
    { value: '20', label: '20%' },
  ];

  constructor(private fb: FormBuilder) {
    // Inicialização do formulário reativo com validações básicas obrigatórias
    this.deductionsForm = this.fb.group({
      socialSecurity: ['', Validators.required],
      irt: ['', Validators.required],
      loan: [0, [Validators.min(0)]],
      absences: [0, [Validators.min(0)]],
      otherDeductions: [0, [Validators.min(0)]],
    });
  }

  // Gravação dos dados cadastrados de deduções
  public onSubmit(): void {
    if (this.deductionsForm.valid) {
      console.log('Dados de deduções enviados:', this.deductionsForm.value);
    } else {
      this.deductionsForm.markAllAsTouched();
    }
  }
}