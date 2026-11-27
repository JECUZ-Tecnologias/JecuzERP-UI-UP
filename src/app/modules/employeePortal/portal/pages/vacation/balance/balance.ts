import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { VacationService } from '../../../../core/services/vacation.service';
import { VacationBalance as VacationBalanceModel, VacationRequest } from '../../../../core/models/vacation.model';

@Component({
  selector: 'app-vacation-balance',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './balance.html',
  styleUrls: ['./balance.scss']
})
export class VacationBalance implements OnInit {
  balance!: VacationBalanceModel;
  history: VacationRequest[] = [];
  loading = true;

  constructor(private service: VacationService) { }

  ngOnInit(): void {
    this.service.getBalance().subscribe(b => { this.balance = b; this.loading = false; });
    this.service.getMyVacations().subscribe(h => this.history = h);
  }

  formatDate(d: Date): string {
    return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'long', year: 'numeric' });
  }

  getPercent(v: number): number {
    return this.balance ? (v / this.balance.total) * 100 : 0;
  }

  getDaysUntilExpiry(): number {
    if (!this.balance?.expiresOn) return 0;
    return Math.ceil((new Date(this.balance.expiresOn).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
  }
}