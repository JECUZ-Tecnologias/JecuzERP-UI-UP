import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  inject,
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { AuthService } from '../auth.service/auth.service';
import { LoginResult } from '../models/auth.models';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],
})
export class Login implements OnInit {
  @Input() navigateOnSuccess = true;
  @Input() prefillEmail?: string;

  @Output() loginSuccess = new EventEmitter<void>();

  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly auth = inject(AuthService);

  readonly form: FormGroup;

  hide = true;

  errorMessage: string | null = null;
  successMessage: string | null = null;
  isLoading = false;

  constructor() {
    this.form = this.fb.group({
      userName: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    if (this.prefillEmail) {
      this.form.patchValue({
        userName: this.prefillEmail,
      });
    }
  }

  login(): void {
    this.clearMessages();

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const userName = this.form.get('userName')?.value;

    const password = this.form.get('password')?.value;

    this.isLoading = true;

    this.auth.login(userName, password).subscribe({
      next: (result) => {
        this.isLoading = false;

        this.handleLoginResult(result, userName);
      },
      error: (error) => {
        this.isLoading = false;

        this.handleLoginError(error);
      },
    });
  }

  goToForgotPassword(): void {
    void this.router.navigate(['/forgot-password']);
  }

  goToRegister(): void {
    void this.router.navigate(['/register']);
  }

  private handleLoginResult(result: LoginResult, userName: string): void {
    switch (result.status) {
      case 'USER_NOT_FOUND':
        void this.router.navigate(['/register'], {
          state: {
            emailFromLogin: userName,
          },
        });
        return;

      case 'WRONG_PASSWORD':
        this.errorMessage = 'Senha incorreta.';
        return;

      case 'OTP_REQUIRED':
        void this.router.navigate(['/verify-otp'], {
          state: {
            email: userName,
            sessionId: result.sessionId,
          },
        });
        return;

      case 'OK':
        this.successMessage = 'Login efectuado com sucesso!';

        this.loginSuccess.emit();

        if (this.navigateOnSuccess) {
          void this.router.navigate(['/home']);
        }

        return;

      case 'INVALID':
        this.errorMessage = 'Dados de autenticação inválidos.';
        return;

      case 'UNKNOWN_ERROR':
      default:
        this.errorMessage = 'Erro desconhecido. Tente novamente.';
    }
  }

  private handleLoginError(error: unknown): void {
    const loginError = error as LoginResult;

    switch (loginError.status) {
      case 'WRONG_PASSWORD':
        this.errorMessage = 'Senha incorreta.';
        break;

      case 'USER_NOT_FOUND':
        void this.router.navigate(['/register'], {
          state: {
            emailFromLogin: this.form.get('userName')?.value,
          },
        });
        break;

      default:
        this.errorMessage = 'Erro ao realizar login. Verifique a sua ligação.';
    }
  }

  private clearMessages(): void {
    this.errorMessage = null;
    this.successMessage = null;
  }
}
