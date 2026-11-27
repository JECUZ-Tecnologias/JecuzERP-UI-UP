import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { StaffWebsiteService } from '../../core/services/staff-website.service';
import { QuickLink, NewsItem, Announcement, EventItem } from '../../core/models/staff-website.models';

interface Slide {
  title: string;
  subtitle: string;
  btn1: string;
  btn2: string;
  bg: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class Home implements OnInit, OnDestroy {
  quickLinks: QuickLink[] = [];
  news: NewsItem[] = [];
  announcements: Announcement[] = [];
  upcomingEvents: EventItem[] = [];
  currentDate = new Date();
  userName = 'João';

  slides: Slide[] = [
    {
      title: 'Bem-vindo ao <span style="color: #00c6ff;">Jecuz Staff</span>',
      subtitle: 'O seu portal interno para informações, recursos e comunicação da empresa.',
      btn1: '<i class="fas fa-user-circle"></i> Meu Perfil',
      btn2: '<i class="fas fa-bullhorn"></i> Notícias',
      bg: 'linear-gradient(rgba(0, 45, 90, 0.85), rgba(0, 58, 112, 0.9)), url("https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1600&q=80") no-repeat center center/cover, linear-gradient(to right, #002d5a, #003a70)'
    },
    {
      title: 'Recursos <span style="color: #00c6ff;">Humanos</span>',
      subtitle: 'Aceda a salários, férias, avaliações e muito mais.',
      btn1: '<i class="fas fa-money-bill-wave"></i> Salários',
      btn2: '<i class="fas fa-calendar-alt"></i> Férias',
      bg: 'linear-gradient(rgba(0, 45, 90, 0.85), rgba(0, 74, 143, 0.9)), url("https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1600&q=80") no-repeat center center/cover, linear-gradient(to right, #002d5a, #004a8f)'
    },
    {
      title: 'Comunicação <span style="color: #00c6ff;">Interna</span>',
      subtitle: 'Mantenha-se atualizado com as últimas notícias e eventos da empresa.',
      btn1: '<i class="fas fa-newspaper"></i> Notícias',
      btn2: '<i class="fas fa-calendar-check"></i> Eventos',
      bg: 'linear-gradient(rgba(0, 45, 90, 0.85), rgba(0, 94, 168, 0.9)), url("https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1600&q=80") no-repeat center center/cover, linear-gradient(to right, #002d5a, #005ea8)'
    }
  ];

  currentSlide = 0;
  private intervalId: any;

  constructor(private staffService: StaffWebsiteService) { }

  ngOnInit(): void {
    this.staffService.getQuickLinks().subscribe((data: QuickLink[]) => this.quickLinks = data);
    this.staffService.getNews().subscribe((data: NewsItem[]) => this.news = data);
    this.staffService.getAnnouncements().subscribe((data: Announcement[]) => this.announcements = data);
    this.staffService.getUpcomingEvents().subscribe((data: EventItem[]) => this.upcomingEvents = data);
    this.startAutoSlide();
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  startAutoSlide(): void {
    this.intervalId = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  nextSlide(): void {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  }

  prevSlide(): void {
    this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
  }

  setSlide(index: number): void {
    this.currentSlide = index;
  }

  getGreeting(): string {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bom dia';
    if (hour < 18) return 'Boa tarde';
    return 'Boa noite';
  }

  formatDate(date: Date): string {
    return date.toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' });
  }
}
