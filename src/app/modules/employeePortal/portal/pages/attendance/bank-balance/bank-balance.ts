import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AttendanceService } from '../../../../core/services/attendance.service';
import { BankMovement, HourBankBalance } from '../../../../core/models/attendance.model';

@Component({
  selector: 'app-bank-balance',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bank-balance.html',
  styleUrls: ['./bank-balance.scss']
})
export class BankBalance implements OnInit {

  balance!: HourBankBalance;
  movements: BankMovement[] = [];
  loading = true;

  constructor(private service: AttendanceService) { }

  ngOnInit(): void {
    this.service.getHourBankBalance().subscribe(b => this.balance = b);
    this.service.getBankMovements().subscribe(m => { this.movements = m; this.loading = false; });
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  formatHours(h: number): string {
    const sign = h < 0 ? '-' : '';
    const abs = Math.abs(h);
    const hours = Math.floor(abs);
    const mins = Math.round((abs - hours) * 60);
    return sign + hours + 'h' + (mins > 0 ? ' ' + mins.toString().padStart(2, '0') + 'm' : '');
  }

  getCapacityPercent(): number {
    if (!this.balance) return 0;
    return Math.min(100, Math.abs(this.balance.currentBalance / this.balance.limit) * 100);
  }
}