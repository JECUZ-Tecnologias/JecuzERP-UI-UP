import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CareerService } from '../../../../core/services/career.service';
import { Promotion } from '../../../../core/models/career.model';

@Component({
  selector: 'app-career-promotions',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './promotions.html',
  styleUrls: ['./promotions.scss']
})
export class CareerPromotions implements OnInit {
  promotions: Promotion[] = [];
  filtered: Promotion[] = [];
  loading = true;
  activeFilter: 'all' | 'promotion' | 'progression' | 'adjustment' = 'all';

  constructor(private service: CareerService) { }

  ngOnInit(): void {
    this.service.getPromotions().subscribe(p => { this.promotions = p; this.applyFilter(); this.loading = false; });
  }

  setFilter(f: typeof this.activeFilter): void { this.activeFilter = f; this.applyFilter(); }
  applyFilter(): void { this.filtered = this.activeFilter === 'all' ? this.promotions : this.promotions.filter(p => p.type === this.activeFilter); }
  countByType(t: string): number { return this.promotions.filter(p => p.type === t).length; }

  formatDate(d: Date): string { return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'long', year: 'numeric' }); }
  formatSalary(v: number): string { return new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA', maximumFractionDigits: 0 }).format(v); }
  getTypeLabel(t: string): string { const m: any = { promotion: 'Promoção', progression: 'Progressão', lateral: 'Lateral', adjustment: 'Ajuste' }; return m[t] || t; }
  getTypeIcon(t: string): string { const m: any = { promotion: 'fa-arrow-up', progression: 'fa-arrow-right', lateral: 'fa-exchange-alt', adjustment: 'fa-sliders-h' }; return m[t] || 'fa-circle'; }
  getRaisePercent(from: number, to: number): number { return Math.round(((to - from) / from) * 100); }
}