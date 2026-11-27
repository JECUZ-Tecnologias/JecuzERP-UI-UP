import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { VacationService } from '../../../../core/services/vacation.service';
import { VacationRequest } from '../../../../core/models/vacation.model';

@Component({
  selector: 'app-vacation-mine',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './mine.html',
  styleUrls: ['./mine.scss']
})
export class VacationMine implements OnInit {
  vacations: VacationRequest[] = [];
  filtered: VacationRequest[] = [];
  loading = true;
  viewMode: 'list' | 'grid' = 'grid';
  activeFilter: 'all' | 'pending' | 'approved' | 'rejected' = 'all';

  constructor(private service: VacationService) { }

  ngOnInit(): void {
    this.service.getMyVacations().subscribe(data => {
      this.vacations = data;
      this.applyFilter();
      this.loading = false;
    });
  }

  setView(m: 'list' | 'grid'): void { this.viewMode = m; }
  setFilter(f: typeof this.activeFilter): void { this.activeFilter = f; this.applyFilter(); }

  applyFilter(): void {
    this.filtered = this.activeFilter === 'all' ? this.vacations : this.vacations.filter(v => v.status === this.activeFilter);
  }

  countByStatus(s: string): number { return this.vacations.filter(v => v.status === s).length; }

  cancelVacation(id: number): void {
    if (confirm('Cancelar este pedido de férias?')) {
      this.service.cancelVacation(id).subscribe(() => {
        this.vacations = this.vacations.map(v => v.id === id ? { ...v, status: 'cancelled' as const } : v);
        this.applyFilter();
      });
    }
  }

  formatDate(d: Date): string { return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' }); }

  getTypeLabel(t: string): string {
    const m: any = { vacation: 'Férias', sick: 'Baixa médica', maternity: 'Licença maternidade', paternity: 'Licença paternidade', bereavement: 'Falecimento', unpaid: 'Sem vencimento', marriage: 'Casamento', other: 'Outro' };
    return m[t] || t;
  }
  getTypeIcon(t: string): string {
    const m: any = { vacation: 'fa-umbrella-beach', sick: 'fa-notes-medical', maternity: 'fa-baby', paternity: 'fa-baby', bereavement: 'fa-heart-broken', unpaid: 'fa-user-clock', marriage: 'fa-ring', other: 'fa-calendar' };
    return m[t] || 'fa-calendar';
  }
  getStatusLabel(s: string): string {
    const m: any = { pending: 'Pendente', approved: 'Aprovada', rejected: 'Rejeitada', cancelled: 'Cancelada' };
    return m[s] || s;
  }
  getStatusIcon(s: string): string {
    const m: any = { pending: 'fa-clock', approved: 'fa-check-circle', rejected: 'fa-times-circle', cancelled: 'fa-ban' };
    return m[s] || 'fa-circle';
  }
}