import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { AuthHttpService } from '../http/auth-http.service';

import {
  LoginPayload,
  LoginResponse,
  OtpVerificationResponse,
  RefreshTokenResponse,
  VerifyOtpPayload,
} from '../../../jecuzAuth/models/auth.models';

@Injectable({
  providedIn: 'root',
})
export class AuthApi {
  constructor(private readonly authHttp: AuthHttpService) {}

  login(payload: LoginPayload): Observable<LoginResponse> {
    return this.authHttp.post<LoginResponse>('v1/auth/login', payload);
  }

  verifyOtp(payload: VerifyOtpPayload): Observable<OtpVerificationResponse> {
    return this.authHttp.post<OtpVerificationResponse>(
      'v1/auth/verify-otp',
      payload,
    );
  }

  refresh(refreshToken: string): Observable<RefreshTokenResponse> {
    return this.authHttp.post<RefreshTokenResponse>(
      'v1/auth/refresh',
      {},
      {
        headers: {
          Authorization: `Bearer ${refreshToken}`,
        },
      },
    );
  }
}
