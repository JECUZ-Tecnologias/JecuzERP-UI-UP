import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-remuneration',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './remuneration.html',
  styleUrls: ['./remuneration.scss'],
})
export class Remuneration {
  public remunerationForm: FormGroup;

  constructor(private fb: FormBuilder) {
    // Definição e inicialização do formulário de proventos/remunerações
    this.remunerationForm = this.fb.group({
      baseSalary: [0, [Validators.required, Validators.min(0)]],
      dailySalary: [0, [Validators.min(0)]],
      hourlySalary: [0, [Validators.min(0)]],
      vacation: [false],
      socialSecurity: [false],
      healthPlan: [false],
      transport: [false],
      bonus: [0, [Validators.min(0)]],
      commission: [0, [Validators.min(0)]],
      recognition: ['']
    });
  }

  // Submete e expõe os dados de folha de pagamento consolidados
  public onSubmit(): void {
    if (this.remunerationForm.valid) {
      console.log('Dados de remuneração enviados:', this.remunerationForm.value);
    } else {
      this.remunerationForm.markAllAsTouched();
    }
  }
}