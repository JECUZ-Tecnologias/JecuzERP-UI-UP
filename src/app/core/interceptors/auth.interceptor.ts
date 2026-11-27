import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';

import { catchError, switchMap, throwError, timeout } from 'rxjs';

import { environment } from '@environments/environment';

import { AuthService } from '../../jecuzAuth/auth.service/auth.service';
import { TokenStorageService } from '../services/token-storage.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const tokenStorage = inject(TokenStorageService);
  const router = inject(Router);

  const isJaipRequest = req.url.startsWith(environment.jaipApiUrl);

  const isHcmRequest = req.url.startsWith(environment.hcmApiUrl);

  const isApiRequest = isJaipRequest || isHcmRequest;

  if (!isApiRequest) {
    return next(req);
  }

  const publicRoutes = [
    '/v1/auth/login',
    '/v1/auth/refresh',
    '/v1/auth/verify-otp',
  ];

  const isPublicRoute = publicRoutes.some((route) => req.url.includes(route));

  const accessToken = tokenStorage.accessToken;

  let authRequest = req;

  if (accessToken && !isPublicRoute) {
    authRequest = req.clone({
      setHeaders: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
  }

  return next(authRequest).pipe(
    catchError((error: unknown) => {
      if (!(
        error instanceof HttpErrorResponse &&
        error.status === 401 &&
        !isPublicRoute
      )) {
        return throwError(() => error);
      }

      const refreshToken = tokenStorage.refreshToken;

      if (!refreshToken) {
        authService.clearAuthData();

        void router.navigate(['/login'], {
          queryParams: {
            reason: 'session_expired',
          },
        });

        return throwError(() => error);
      }

      return authService.refreshToken().pipe(
        timeout(5000),

        switchMap(() => {
          const newAccessToken = tokenStorage.accessToken;

          if (!newAccessToken) {
            authService.clearAuthData();

            void router.navigate(['/login'], {
              queryParams: {
                reason: 'session_expired',
              },
            });

            return throwError(
              () => new Error('Access token não disponível após refresh.'),
            );
          }

          const retryRequest = req.clone({
            setHeaders: {
              Authorization: `Bearer ${newAccessToken}`,
            },
          });

          return next(retryRequest);
        }),

        catchError((refreshError: unknown) => {
          authService.clearAuthData();

          void router.navigate(['/login'], {
            queryParams: {
              reason: 'session_expired',
            },
          });

          return throwError(() => refreshError);
        }),
      );
    }),
  );
};
