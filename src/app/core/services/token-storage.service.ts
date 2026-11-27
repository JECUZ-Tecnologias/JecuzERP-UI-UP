import { Injectable } from '@angular/core';

import { JwtPayload } from '../../jecuzAuth/models/auth.models';

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  REFRESH_TOKEN: 'refresh_token',
  USER_ROLES: 'user_roles',
  USER_EMAIL: 'user_email',
  USER_ID: 'user_id',
  JAIP_SESSION_ID: 'jaip_session_id',
  MFA_SESSION_ID: 'mfa_session_id',
  MFA_TEMP_EMAIL: 'mfa_temp_email',
  TOKEN_EXPIRY: 'token_expiry',
} as const;

@Injectable({
  providedIn: 'root',
})
export class TokenStorageService {
  // ---------------------------------------------------------------------------
  // Access token
  // ---------------------------------------------------------------------------

  get accessToken(): string | null {
    return localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  }

  setAccessToken(token: string): void {
    localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
  }

  // ---------------------------------------------------------------------------
  // Refresh token
  // ---------------------------------------------------------------------------

  get refreshToken(): string | null {
    return localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
  }

  setRefreshToken(token: string): void {
    localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, token);
  }

  // ---------------------------------------------------------------------------
  // JAIP session
  // ---------------------------------------------------------------------------

  get sessionId(): string | null {
    return localStorage.getItem(STORAGE_KEYS.JAIP_SESSION_ID);
  }

  setSessionId(sessionId: string): void {
    localStorage.setItem(STORAGE_KEYS.JAIP_SESSION_ID, sessionId);
  }

  // ---------------------------------------------------------------------------
  // MFA
  // ---------------------------------------------------------------------------

  get mfaSessionId(): string | null {
    return localStorage.getItem(STORAGE_KEYS.MFA_SESSION_ID);
  }

  setMfaSessionId(sessionId: string): void {
    localStorage.setItem(STORAGE_KEYS.MFA_SESSION_ID, sessionId);
  }

  get mfaEmail(): string | null {
    return localStorage.getItem(STORAGE_KEYS.MFA_TEMP_EMAIL);
  }

  setMfaEmail(email: string): void {
    localStorage.setItem(STORAGE_KEYS.MFA_TEMP_EMAIL, email);
  }

  clearMfaData(): void {
    localStorage.removeItem(STORAGE_KEYS.MFA_SESSION_ID);
    localStorage.removeItem(STORAGE_KEYS.MFA_TEMP_EMAIL);
  }

  // ---------------------------------------------------------------------------
  // User
  // ---------------------------------------------------------------------------

  get userEmail(): string | null {
    return localStorage.getItem(STORAGE_KEYS.USER_EMAIL);
  }

  get userId(): number | null {
    const value = localStorage.getItem(STORAGE_KEYS.USER_ID);

    if (!value) {
      return null;
    }

    const id = Number(value);

    return Number.isNaN(id) ? null : id;
  }

  get roles(): string[] {
    const value = localStorage.getItem(STORAGE_KEYS.USER_ROLES);

    if (!value) {
      return [];
    }

    try {
      const roles = JSON.parse(value);

      return Array.isArray(roles) ? roles : [];
    } catch {
      return [];
    }
  }

  setUserData(params: {
    userId: number;
    email: string;
    roles: string[];
  }): void {
    localStorage.setItem(STORAGE_KEYS.USER_ID, String(params.userId));
    localStorage.setItem(STORAGE_KEYS.USER_EMAIL, params.email);
    localStorage.setItem(STORAGE_KEYS.USER_ROLES, JSON.stringify(params.roles));
  }

  // ---------------------------------------------------------------------------
  // Token expiry
  // ---------------------------------------------------------------------------

  get tokenExpiry(): number | null {
    const value = localStorage.getItem(STORAGE_KEYS.TOKEN_EXPIRY);

    if (!value) {
      return null;
    }

    const expiry = Number(value);

    return Number.isNaN(expiry) ? null : expiry;
  }

  setTokenExpiry(expiresIn: number): void {
    const expiry = Date.now() + expiresIn * 1000;

    localStorage.setItem(STORAGE_KEYS.TOKEN_EXPIRY, String(expiry));
  }

  // ---------------------------------------------------------------------------
  // Token helpers
  // ---------------------------------------------------------------------------

  hasAccessToken(): boolean {
    return !!this.accessToken;
  }

  hasRefreshToken(): boolean {
    return !!this.refreshToken;
  }

  decodeAccessToken(): JwtPayload | null {
    return this.decodeJwt(this.accessToken);
  }

  decodeRefreshToken(): JwtPayload | null {
    return this.decodeJwt(this.refreshToken);
  }

  // ---------------------------------------------------------------------------
  // Access token expiration
  // ---------------------------------------------------------------------------

  isAccessTokenExpired(): boolean {
    const expiry = this.getAccessTokenExpiry();

    if (!expiry) {
      return true;
    }

    return Date.now() >= expiry;
  }

  /**
   * Verifica se o access token vai expirar dentro do período indicado.
   *
   * Exemplo:
   * isAccessTokenExpiringSoon(120)
   *
   * Retorna true se o token expirar nos próximos 120 segundos.
   */
  isAccessTokenExpiringSoon(seconds = 120): boolean {
    const expiry = this.getAccessTokenExpiry();

    if (!expiry) {
      return true;
    }

    const threshold = Date.now() + seconds * 1000;

    return expiry <= threshold;
  }

  /**
   * Obtém a data de expiração do access token.
   *
   * Primeiro utiliza o valor guardado em token_expiry.
   * Se não existir, tenta obter o exp directamente do JWT.
   */
  private getAccessTokenExpiry(): number | null {
    const storedExpiry = this.tokenExpiry;

    if (storedExpiry) {
      return storedExpiry;
    }

    const payload = this.decodeAccessToken();

    if (!payload?.exp) {
      return null;
    }

    return payload.exp * 1000;
  }

  // ---------------------------------------------------------------------------
  // Refresh token expiration
  // ---------------------------------------------------------------------------

  isRefreshTokenExpired(): boolean {
    const payload = this.decodeRefreshToken();

    if (!payload?.exp) {
      return true;
    }

    return Date.now() >= payload.exp * 1000;
  }

  isValidRefreshToken(): boolean {
    const payload = this.decodeRefreshToken();

    if (!payload?.exp) {
      return false;
    }

    return payload.exp * 1000 > Date.now();
  }

  // ---------------------------------------------------------------------------
  // Clear
  // ---------------------------------------------------------------------------

  clear(): void {
    Object.values(STORAGE_KEYS).forEach((key) => {
      localStorage.removeItem(key);
    });
  }

  // ---------------------------------------------------------------------------
  // JWT
  // ---------------------------------------------------------------------------

  private decodeJwt(token: string | null): JwtPayload | null {
    if (!token) {
      return null;
    }

    const parts = token.split('.');

    if (parts.length !== 3) {
      return null;
    }

    try {
      const payload = this.decodeBase64Url(parts[1]);

      return JSON.parse(payload) as JwtPayload;
    } catch {
      return null;
    }
  }

  private decodeBase64Url(value: string): string {
    const base64 = value
      .replace(/-/g, '+')
      .replace(/_/g, '/')
      .padEnd(value.length + ((4 - (value.length % 4)) % 4), '=');

    return atob(base64);
  }
}
