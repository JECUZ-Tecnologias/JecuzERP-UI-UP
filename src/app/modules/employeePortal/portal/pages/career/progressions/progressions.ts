import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CareerService } from '../../../../core/services/career.service';
import { Promotion } from '../../../../core/models/career.model';

@Component({
  selector: 'app-career-progressions',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './progressions.html',
  styleUrls: ['./progressions.scss']
})
export class CareerProgressions implements OnInit {
  progressions: Promotion[] = [];
  loading = true;

  constructor(private service: CareerService) { }

  ngOnInit(): void {
    this.service.getPromotions().subscribe(p => {
      this.progressions = p.filter(x => x.type === 'progression' || x.type === 'adjustment' || x.type === 'promotion');
      this.loading = false;
    });
  }

  formatDate(d: Date): string { return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'long', year: 'numeric' }); }
  formatSalary(v: number): string { return new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA', maximumFractionDigits: 0 }).format(v); }
  getRaise(from: number, to: number): number { return Math.round(((to - from) / from) * 100); }
  getTypeLabel(t: string): string { const m: any = { promotion: 'Promoção', progression: 'Progressão', adjustment: 'Ajuste', lateral: 'Lateral' }; return m[t] || t; }
  getTypeColor(t: string): string { const m: any = { promotion: '#16a34a', progression: '#0b3ba3', adjustment: '#64748b', lateral: '#7c3aed' }; return m[t] || '#64748b'; }
}