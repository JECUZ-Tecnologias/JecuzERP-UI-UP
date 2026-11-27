import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { interval, Subscription } from 'rxjs';

import { AuthService } from './jecuzAuth/auth.service/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: ` <router-outlet></router-outlet> `,
})
export class App implements OnInit, OnDestroy {
  private refreshSubscription?: Subscription;

  constructor(private readonly authService: AuthService) {}

  ngOnInit(): void {
    this.startTokenRefresh();
  }

  ngOnDestroy(): void {
    this.refreshSubscription?.unsubscribe();
  }

  private startTokenRefresh(): void {
    this.refreshSubscription = interval(60 * 1000).subscribe(() => {
      if (
        this.authService.isAuthenticated() &&
        this.authService.isTokenExpiringSoon(120)
      ) {
        this.authService.refreshToken().subscribe({
          next: () => {
            console.log('Token renovado proativamente.');
          },

          error: (error) => {
            console.warn('Falha na renovação proativa.', error);
          },
        });
      }
    });
  }
}
