export type AuthMode = 'REAL' | 'MOCK';

export type LoginStatus =
  | 'OK'
  | 'OTP_REQUIRED'
  | 'USER_NOT_FOUND'
  | 'WRONG_PASSWORD'
  | 'UNKNOWN_ERROR'
  | 'INVALID';

export interface LoginPayload {
  password: string;
  userName: string;
  realm: string;
  clientId: string;
  ipAddress: string;
  userAgent: string;
  mfaVerified: boolean;
}

export interface VerifyOtpPayload {
  sessionId: string;
  otpCode: string;
  email: string;
  mfaVerified: boolean;
}

export interface Permission {
  id: number;
  name: string;
}

export interface AuthConfig {
  mode: AuthMode;
  realm: string;
  clientId: string;
  ipAddress: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
  userId: number;
  username: string;
  email: string;
  roles: string[];
  permissions: Permission[];
  mfaRequired: boolean;
  mfaMethod: string | null;
  sessionId: string;
}

export interface OtpVerificationResponse {
  status: string;
  accessToken?: string;
  refreshToken?: string;
  expiresIn?: number;
  roles?: string[];
}

export interface RefreshTokenResponse {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface LoginResult {
  status: LoginStatus;

  accessToken?: string;
  refreshToken?: string;
  roles?: string[];
  sessionId?: string;

  tempToken?: string;
  mfaMethod?: string | null;

  error?: unknown;
}

export interface JwtPayload {
  exp?: number;
  sub?: string;
  [key: string]: unknown;
}

export interface HcmSessionResponse {
  [key: string]: unknown;
}
