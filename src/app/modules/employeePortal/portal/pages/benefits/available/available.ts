import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BenefitService } from '../../../../core/services/benefit.service';
import { AvailableBenefit, BenefitType } from '../../../../core/models/benefit.model';

@Component({
  selector: 'app-benefits-available',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './available.html',
  styleUrls: ['./available.scss']
})
export class BenefitsAvailable implements OnInit {
  benefits: AvailableBenefit[] = [];
  filtered: AvailableBenefit[] = [];
  loading = true;
  activeFilter: 'all' | BenefitType = 'all';
  onlyEligible = true;
  toast: { type: 'success' | 'error'; message: string } | null = null;
  private toastTimer: any = null;

  categories: { key: 'all' | BenefitType; label: string; icon: string }[] = [
    { key: 'all', label: 'Todos', icon: 'fa-th-large' },
    { key: 'health', label: 'Saúde', icon: 'fa-heartbeat' },
    { key: 'life-insurance', label: 'Seguros', icon: 'fa-shield-alt' },
    { key: 'education', label: 'Educação', icon: 'fa-graduation-cap' },
    { key: 'wellness', label: 'Wellness', icon: 'fa-dumbbell' },
    { key: 'retirement', label: 'Reforma', icon: 'fa-piggy-bank' },
    { key: 'housing', label: 'Habitação', icon: 'fa-home' },
    { key: 'dental', label: 'Dentário', icon: 'fa-tooth' }
  ];

  constructor(private service: BenefitService) { }

  ngOnInit(): void {
    this.service.getAvailableBenefits().subscribe(b => {
      this.benefits = b;
      this.applyFilter();
      this.loading = false;
    });
  }

  setFilter(f: 'all' | BenefitType): void { this.activeFilter = f; this.applyFilter(); }
  toggleEligible(): void { this.onlyEligible = !this.onlyEligible; this.applyFilter(); }

  applyFilter(): void {
    let list = [...this.benefits];
    if (this.activeFilter !== 'all') list = list.filter(b => b.type === this.activeFilter);
    if (this.onlyEligible) list = list.filter(b => b.isEligible);
    this.filtered = list;
  }

  countByType(t: string): number { return this.benefits.filter(b => b.type === t).length; }

  enroll(b: Benefit): void {
    if (b.isEnrolled || !b.isEligible) return;
    if (!confirm('Submeter adesão a "' + b.name + '"?')) return;
    this.service.enrollInBenefit(b.id).subscribe(res => {
      if (res.success) b.isEnrolled = true;
      this.showToast(res.success ? 'success' : 'error', res.message);
    });
  }

  formatCurrency(v: number): string {
    return new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA', maximumFractionDigits: 0 }).format(v);
  }
  getFrequencyLabel(f: string): string {
    const m: any = { monthly: 'mensal', annual: 'anual', 'one-time': 'único' };
    return m[f] || f;
  }
  getTypeLabel(t: string): string {
    const m: any = { health: 'Saúde', 'life-insurance': 'Seguro', meal: 'Alimentação', transport: 'Transporte', housing: 'Habitação', education: 'Educação', wellness: 'Wellness', retirement: 'Reforma', dental: 'Dentário', other: 'Outro' };
    return m[t] || t;
  }

  showToast(type: 'success' | 'error', message: string): void {
    this.toast = { type, message };
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toast = null, 4000);
  }
  dismissToast(): void { if (this.toastTimer) clearTimeout(this.toastTimer); this.toast = null; }
}

interface Benefit extends AvailableBenefit {}