import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  BehaviorSubject,
  Observable,
  catchError,
  map,
  tap,
  throwError,
} from 'rxjs';

import { AuthApi } from '../../core/api/auth/auth.api';
import { TokenStorageService } from '../../core/services/token-storage.service';

import {
  LoginPayload,
  LoginResponse,
  LoginResult,
  OtpVerificationResponse,
  RefreshTokenResponse,
  VerifyOtpPayload,
} from '../models/auth.models';

import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly authApi = inject(AuthApi);
  private readonly tokenStorage = inject(TokenStorageService);
  private readonly router = inject(Router);

  private readonly authenticatedSubject = new BehaviorSubject<boolean>(
    this.hasValidSession(),
  );

  readonly authenticated$ = this.authenticatedSubject.asObservable();

  // ---------------------------------------------------------------------------
  // Login
  // ---------------------------------------------------------------------------

  login(userName: string, password: string): Observable<LoginResult> {
    const payload: LoginPayload = {
      userName,
      password,
      realm: environment.auth.realm,
      clientId: environment.auth.clientId,
      ipAddress: environment.auth.ipAddress,
      userAgent: navigator.userAgent,
      mfaVerified: false,
    };

    return this.authApi
      .login(payload)
      .pipe(map((response) => this.normalizeLoginResponse(response)));
  }

  // ---------------------------------------------------------------------------
  // OTP
  // ---------------------------------------------------------------------------

  verifyOtp(payload: VerifyOtpPayload): Observable<OtpVerificationResponse> {
    return this.authApi.verifyOtp(payload).pipe(
      tap((response) => {
        if (response.accessToken && response.refreshToken) {
          this.tokenStorage.setAccessToken(response.accessToken);

          this.tokenStorage.setRefreshToken(response.refreshToken);

          if (response.expiresIn) {
            this.tokenStorage.setTokenExpiry(response.expiresIn);
          }

          this.tokenStorage.clearMfaData();

          this.authenticatedSubject.next(true);
        }
      }),
    );
  }

  // ---------------------------------------------------------------------------
  // Refresh
  // ---------------------------------------------------------------------------

  refreshToken(): Observable<RefreshTokenResponse> {
    const refreshToken = this.tokenStorage.refreshToken;

    if (!refreshToken) {
      return throwError(() => new Error('Refresh token não disponível.'));
    }

    if (!this.tokenStorage.isValidRefreshToken()) {
      this.clearAuthData();

      return throwError(() => new Error('Refresh token expirado.'));
    }

    return this.authApi.refresh(refreshToken).pipe(
      tap((response) => {
        this.tokenStorage.setAccessToken(response.accessToken);

        this.tokenStorage.setRefreshToken(response.refreshToken);

        this.tokenStorage.setTokenExpiry(response.expiresIn);

        this.authenticatedSubject.next(true);
      }),
      catchError((error) => {
        this.clearAuthData();

        return throwError(() => error);
      }),
    );
  }

  // ---------------------------------------------------------------------------
  // Session
  // ---------------------------------------------------------------------------

  isAuthenticated(): boolean {
    return this.hasValidSession();
  }

  hasValidSession(): boolean {
    if (!this.tokenStorage.accessToken) {
      return false;
    }

    if (!this.tokenStorage.isAccessTokenExpired()) {
      return true;
    }

    return this.tokenStorage.isValidRefreshToken();
  }

  isTokenExpiringSoon(seconds = 120): boolean {
    return this.tokenStorage.isAccessTokenExpiringSoon(seconds);
  }

  // ---------------------------------------------------------------------------
  // Logout
  // ---------------------------------------------------------------------------

  logout(): void {
    this.clearAuthData();

    void this.router.navigate(['/login']);
  }

  clearAuthData(): void {
    this.tokenStorage.clear();

    this.authenticatedSubject.next(false);
  }

  // ---------------------------------------------------------------------------
  // Navigation
  // ---------------------------------------------------------------------------

  navigateToHome(): void {
    void this.router.navigate(['/home']);
  }

  // ---------------------------------------------------------------------------
  // User
  // ---------------------------------------------------------------------------

  get currentUserId(): number | null {
    return this.tokenStorage.userId;
  }

  get currentUserEmail(): string | null {
    return this.tokenStorage.userEmail;
  }

  get currentUserRoles(): string[] {
    return this.tokenStorage.roles;
  }

  get sessionId(): string | null {
    return this.tokenStorage.sessionId;
  }

  get accessToken(): string | null {
    return this.tokenStorage.accessToken;
  }

  // ---------------------------------------------------------------------------
  // Private
  // ---------------------------------------------------------------------------

  private normalizeLoginResponse(response: LoginResponse): LoginResult {
    // -------------------------------------------------------------------------
    // MFA / OTP
    // -------------------------------------------------------------------------

    if (response.mfaRequired) {
      this.handleMfaRequired(response);

      return {
        status: 'OTP_REQUIRED',
        sessionId: response.sessionId,
        mfaMethod: response.mfaMethod,
      };
    }

    // -------------------------------------------------------------------------
    // Login successful
    // -------------------------------------------------------------------------

    if (response.accessToken && response.refreshToken) {
      this.storeAuthentication(response);

      return {
        status: 'OK',
        accessToken: response.accessToken,
        refreshToken: response.refreshToken,
        roles: response.roles,
        sessionId: response.sessionId,
        mfaMethod: response.mfaMethod,
      };
    }

    // -------------------------------------------------------------------------
    // Invalid response
    // -------------------------------------------------------------------------

    return {
      status: 'INVALID',
    };
  }

  private storeAuthentication(response: LoginResponse): void {
    this.tokenStorage.setAccessToken(response.accessToken);

    this.tokenStorage.setRefreshToken(response.refreshToken);

    this.tokenStorage.setSessionId(response.sessionId);

    this.tokenStorage.setUserData({
      userId: response.userId,
      email: response.email,
      roles: response.roles,
    });

    this.tokenStorage.setTokenExpiry(response.expiresIn);

    this.tokenStorage.clearMfaData();

    this.authenticatedSubject.next(true);
  }

  private handleMfaRequired(response: LoginResponse): void {
    if (response.sessionId) {
      this.tokenStorage.setMfaSessionId(response.sessionId);
    }

    if (response.email) {
      this.tokenStorage.setMfaEmail(response.email);
    }
  }
}
