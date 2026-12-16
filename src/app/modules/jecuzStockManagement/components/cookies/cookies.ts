import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../../pipes/translate-pipe';

@Component({
  selector: 'app-cookies',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cookies.html',
  styleUrls: ['./cookies.scss']
})
export class Cookies {
openSettings() {
throw new Error('Method not implemented.');
}
  currentDate: string = new Date().toLocaleDateString('pt-PT', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });

  acceptCookies(): void {
    localStorage.setItem('cookiesAccepted', 'true');
    alert('Prefer�ncias de cookies salvas!');
  }
}




