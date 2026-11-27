import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StaffWebsiteService } from '../../core/services/staff-website.service';
import { NewsItem } from '../../core/models/staff-website.models';

@Component({
  selector: 'app-news',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './news.html',
  styleUrls: ['./news.scss']
})
export class News implements OnInit {
  news: NewsItem[] = [];
  featuredNews: NewsItem | null = null;

  constructor(private staffService: StaffWebsiteService) { }

  ngOnInit(): void {
    this.staffService.getNews().subscribe((data: NewsItem[]) => {
      this.news = data;
      // Destacar a primeira notícia
      if (this.news.length > 0) {
        this.featuredNews = this.news[0];
        this.news = this.news.slice(1); // As restantes vão para a grade
      }
    });
  }

  formatDate(date: Date): string {
    return date.toLocaleDateString('pt-PT', { day: '2-digit', month: 'long', year: 'numeric' });
  }
}
