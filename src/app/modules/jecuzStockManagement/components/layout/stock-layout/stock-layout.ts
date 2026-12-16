import { Component, HostListener, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { Navbar } from '../navbar/navbar';
import { Footer } from '../footer/footer';
import { StockHttpService } from '../../../core/api/stock-http.service';

@Component({
  selector: 'app-stock-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, Navbar, Footer],
  templateUrl: './stock-layout.html',
  styleUrls: ['./stock-layout.scss']
})
export class StockLayout implements OnInit, OnDestroy {
  private readonly stockHttp = inject(StockHttpService);

  isCollapsed: boolean = false;
  isHidden: boolean = false;
  isMobile: boolean = false;

  constructor(private router: Router) {
    this.checkScreenSize();
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      if (this.isMobile && !this.isHidden) {
        this.isHidden = true;
      }
    });
  }

  ngOnInit(): void {
    // Propaga a sessão para o backend stkm com o access token
    this.stockHttp.ensureSession().subscribe({
      error: () => {}
    });
  }
  ngOnDestroy(): void {}

  @HostListener('window:resize')
  onResize() {
    this.checkScreenSize();
  }

  checkScreenSize(): void {
    this.isMobile = window.innerWidth < 992;
    if (this.isMobile) {
      this.isHidden = true;
      this.isCollapsed = false;
    } else {
      this.isHidden = false;
      const savedState = localStorage.getItem('sidebarCollapsed');
      this.isCollapsed = savedState === 'true';
    }
  }

  onSidebarStateChanged(event: { collapsed: boolean; hidden: boolean }): void {
    this.isCollapsed = event.collapsed;
    this.isHidden = event.hidden;
    if (!this.isMobile) {
      localStorage.setItem('sidebarCollapsed', String(this.isCollapsed));
    }
  }
}
