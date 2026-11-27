import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BenefitService } from '../../../../core/services/benefit.service';
import { BenefitHistoryEntry } from '../../../../core/models/benefit.model';

@Component({
  selector: 'app-benefits-history',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './history.html',
  styleUrls: ['./history.scss']
})
export class BenefitsHistory implements OnInit {
  history: BenefitHistoryEntry[] = [];
  filtered: BenefitHistoryEntry[] = [];
  loading = true;
  activeFilter: 'all' | 'enrolled' | 'modified' | 'cancelled' = 'all';

  constructor(private service: BenefitService) { }

  ngOnInit(): void {
    this.service.getHistory().subscribe(h => {
      this.history = h.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      this.applyFilter();
      this.loading = false;
    });
  }

  setFilter(f: typeof this.activeFilter): void { this.activeFilter = f; this.applyFilter(); }
  applyFilter(): void { this.filtered = this.activeFilter === 'all' ? this.history : this.history.filter(h => h.action === this.activeFilter); }
  countByAction(a: string): number { return this.history.filter(h => h.action === a).length; }

  formatDate(d: Date): string {
    return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'long', year: 'numeric' });
  }
  getActionLabel(a: string): string {
    const m: any = { enrolled: 'Aderiu', cancelled: 'Cancelou', modified: 'Alterou', suspended: 'Suspendeu', reactivated: 'Reativou' };
    return m[a] || a;
  }
  getActionIcon(a: string): string {
    const m: any = { enrolled: 'fa-plus-circle', cancelled: 'fa-times-circle', modified: 'fa-pen', suspended: 'fa-pause-circle', reactivated: 'fa-redo' };
    return m[a] || 'fa-circle';
  }
  getActionColor(a: string): string {
    const m: any = { enrolled: '#16a34a', cancelled: '#dc2626', modified: '#0b3ba3', suspended: '#64748b', reactivated: '#0891b2' };
    return m[a] || '#64748b';
  }
  getTypeIcon(t: string): string {
    const m: any = { health: 'fa-heartbeat', 'life-insurance': 'fa-shield-alt', meal: 'fa-utensils', transport: 'fa-bus', housing: 'fa-home', education: 'fa-graduation-cap', wellness: 'fa-dumbbell', retirement: 'fa-piggy-bank', dental: 'fa-tooth', other: 'fa-gift' };
    return m[t] || 'fa-gift';
  }
}