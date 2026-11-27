import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';

import { AuthService } from '../auth.service/auth.service';
import { VerifyOtpPayload } from '../models/auth.models';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-otp-verify',
  standalone: true,
  imports: [ReactiveFormsModule, MatButtonModule, MatIconModule],
  templateUrl: './otp-verify.html',
  styleUrls: ['./otp-verify.scss'],
})
export class OtpVerify implements OnInit, OnDestroy {
  form: FormGroup;

  email = '';

  timer = 30;

  canResend = false;

  interval: ReturnType<typeof setInterval> | null = null;

  isLoading = false;

  errorMessage: string | null = null;

  private sessionId = '';

  constructor(
    private readonly fb: FormBuilder,
    private readonly auth: AuthService,
    private readonly router: Router,
  ) {
    this.form = this.fb.group({
      otp: [
        '',
        [Validators.required, Validators.minLength(6), Validators.maxLength(6)],
      ],
    });

    this.email = history.state['email'] || '';

    this.sessionId = history.state['sessionId'] || '';
  }

  ngOnInit(): void {
    this.startTimer();

    if (!this.sessionId) {
      this.sessionId = this.auth.sessionId ?? '';
    }

    if (!this.email) {
      this.email = this.auth.currentUserEmail ?? '';
    }
  }

  ngOnDestroy(): void {
    this.clearTimer();
  }

  startTimer(): void {
    this.clearTimer();

    this.timer = 30;
    this.canResend = false;

    this.interval = setInterval(() => {
      this.timer--;

      if (this.timer <= 0) {
        this.timer = 0;
        this.canResend = true;
        this.clearTimer();
      }
    }, 1000);
  }

  submit(): void {
    this.errorMessage = null;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    if (!this.sessionId) {
      this.errorMessage =
        'Sessão de autenticação não encontrada. Inicie novamente o login.';
      return;
    }

    const code = this.form.get('otp')?.value;

    if (!code) {
      return;
    }

    const payload: VerifyOtpPayload = {
      sessionId: this.sessionId,
      otpCode: code,
      email: this.email,
      mfaVerified: true,
    };

    this.isLoading = true;

    this.auth.verifyOtp(payload).subscribe({
      next: (response) => {
        this.isLoading = false;

        if (response.accessToken && response.refreshToken) {
          void this.router.navigate(['/home']);

          return;
        }

        this.errorMessage = 'Código OTP inválido.';
      },

      error: () => {
        this.isLoading = false;

        this.errorMessage = 'Código OTP inválido ou expirado.';
      },
    });
  }

  private clearTimer(): void {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }
}
