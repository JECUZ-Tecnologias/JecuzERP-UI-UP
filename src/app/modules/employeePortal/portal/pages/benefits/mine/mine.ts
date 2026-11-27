import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BenefitService } from '../../../../core/services/benefit.service';
import { MyBenefit, BenefitsSummary } from '../../../../core/models/benefit.model';

@Component({
  selector: 'app-benefits-mine',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './mine.html',
  styleUrls: ['./mine.scss']
})
export class BenefitsMine implements OnInit {
  benefits: MyBenefit[] = [];
  active: MyBenefit[] = [];
  summary!: BenefitsSummary;
  loading = true;

  constructor(private service: BenefitService) { }

  ngOnInit(): void {
    this.service.getSummary().subscribe(s => this.summary = s);
    this.service.getMyBenefits().subscribe(b => {
      this.benefits = b;
      this.active = b.filter(x => x.status === 'active');
      this.loading = false;
    });
  }

  formatCurrency(v: number): string {
    return new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA', maximumFractionDigits: 0 }).format(v);
  }
  formatDate(d: Date): string {
    return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' });
  }
  getTypeLabel(t: string): string {
    const m: any = { health: 'Saúde', 'life-insurance': 'Seguro de Vida', meal: 'Alimentação', transport: 'Transporte', housing: 'Habitação', education: 'Educação', wellness: 'Wellness', retirement: 'Reforma', dental: 'Dentário', other: 'Outro' };
    return m[t] || t;
  }
  getTypeIcon(t: string): string {
    const m: any = { health: 'fa-heartbeat', 'life-insurance': 'fa-shield-alt', meal: 'fa-utensils', transport: 'fa-bus', housing: 'fa-home', education: 'fa-graduation-cap', wellness: 'fa-dumbbell', retirement: 'fa-piggy-bank', dental: 'fa-tooth', other: 'fa-gift' };
    return m[t] || 'fa-gift';
  }
  getTypeColor(t: string): string {
    const m: any = { health: '#dc2626', 'life-insurance': '#0b3ba3', meal: '#ea580c', transport: '#0891b2', housing: '#7c3aed', education: '#16a34a', wellness: '#16a34a', retirement: '#ea580c', dental: '#0891b2', other: '#64748b' };
    return m[t] || '#64748b';
  }
  getStatusLabel(s: string): string {
    const m: any = { active: 'Ativo', pending: 'Pendente', suspended: 'Suspenso', cancelled: 'Cancelado' };
    return m[s] || s;
  }
  getStatusIcon(s: string): string {
    const m: any = { active: 'fa-check-circle', pending: 'fa-clock', suspended: 'fa-pause-circle', cancelled: 'fa-times-circle' };
    return m[s] || 'fa-circle';
  }
}