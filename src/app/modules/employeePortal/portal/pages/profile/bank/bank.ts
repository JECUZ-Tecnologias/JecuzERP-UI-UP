import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BankProfileService } from '../../../../core/services/bank-profile.service';
import { BankProfile } from '../../../../core/models/bank-profile.model';

@Component({
  selector: 'app-profile-bank',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './bank.html',
  styleUrls: ['./bank.scss']
})
export class ProfileBank implements OnInit {
  profile!: BankProfile;
  loading = true;
  ibanCopied = false;

  constructor(private service: BankProfileService) { }

  ngOnInit(): void {
    this.service.getBankProfile().subscribe({
      next: (data) => { this.profile = data; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  formatDate(date: Date | string): string {
    return new Date(date).toLocaleDateString('pt-PT', {
      day: '2-digit', month: 'long', year: 'numeric'
    });
  }

  formatIban(iban: string): string {
    return iban.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim();
  }

  copyIban(): void {
    const iban = this.profile.primaryAccount.iban.replace(/\s/g, '');
    navigator.clipboard.writeText(iban).then(() => {
      this.ibanCopied = true;
      setTimeout(() => this.ibanCopied = false, 2000);
    });
  }
}
