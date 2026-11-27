import { Component, OnInit } from '@angular/core';

import {
  ReactiveFormsModule,
  Validators,
  NonNullableFormBuilder,
  FormGroup,
} from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthRegisterService } from '@core/services/auth-register.service';

@Component({
  selector: 'app-auth-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './auth-register.html',
  styleUrls: ['./auth-register.scss'],
})
export class AuthRegister implements OnInit {
  form!: FormGroup;
  currentStep = 1;
  isSubmitting = false;
  showPassword = false;
  errorMessage: string | null = null;
  successMessage: string | null = null;

  constructor(
    private fb: NonNullableFormBuilder,
    private authRegisterService: AuthRegisterService,
    private router: Router,
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.form.patchValue({
      userAgent: navigator.userAgent || 'Angular Client',
    });
  }

  private initForm(): void {
    this.form = this.fb.group({
      // Passo 1: Dados do Utilizador
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      userName: ['', [Validators.required, Validators.minLength(4)]],
      password: ['', [Validators.required, Validators.minLength(8)]],

      // Passo 2: Dados da Empresa
      companyName: ['', [Validators.required]],
      companyAcronym: ['', [Validators.required]],
      companyFullName: ['', [Validators.required]],
      taxIdNumber: ['', [Validators.required]],
      phoneNumber: [''],
      mobileNumber: ['', [Validators.required]],
      website: [''],

      // Passo 3: Endereço e Localização
      addressLine: ['', [Validators.required]],
      addressNumber: ['', [Validators.required]],
      addressComplement: [''],
      neighborhood: ['', [Validators.required]],
      city: ['', [Validators.required]],
      state: ['', [Validators.required]],
      country: ['', [Validators.required]],
      postalCode: ['', [Validators.required]],
      countryCode: ['', [Validators.required]],

      ipAddress: ['127.0.0.1'],
      userAgent: [''],
    });
  }

  nextStep(): void {
    if (this.isCurrentStepValid()) {
      this.errorMessage = null;
      if (this.currentStep < 3) {
        this.currentStep++;
      }
    } else {
      this.markCurrentStepControlsAsTouched();
    }
  }

  prevStep(): void {
    this.errorMessage = null;
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  private isCurrentStepValid(): boolean {
    if (this.currentStep === 1) {
      const controls = [
        'firstName',
        'lastName',
        'email',
        'userName',
        'password',
      ];
      return controls.every((c) => this.form.get(c)?.valid);
    } else if (this.currentStep === 2) {
      const controls = [
        'companyName',
        'companyAcronym',
        'companyFullName',
        'taxIdNumber',
        'mobileNumber',
      ];
      return controls.every((c) => this.form.get(c)?.valid);
    }
    return true;
  }

  private markCurrentStepControlsAsTouched(): void {
    let controls: string[] = [];
    if (this.currentStep === 1) {
      controls = ['firstName', 'lastName', 'email', 'userName', 'password'];
    } else if (this.currentStep === 2) {
      controls = [
        'companyName',
        'companyAcronym',
        'companyFullName',
        'taxIdNumber',
        'mobileNumber',
      ];
    }
    controls.forEach((c) => this.form.get(c)?.markAsTouched());
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = null;
    this.successMessage = null;

    this.authRegisterService.register(this.form.value).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.successMessage = 'Registo efetuado com sucesso!';
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 1500);
      },
      error: (err) => {
        console.error('Erro ao registar:', err);
        this.errorMessage =
          err.error?.message ||
          'Ocorreu um erro ao processar o registo. Tente novamente.';
        this.isSubmitting = false;
      },
    });
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  isInvalid(controlName: string): boolean {
    const control = this.form.get(controlName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }
}
