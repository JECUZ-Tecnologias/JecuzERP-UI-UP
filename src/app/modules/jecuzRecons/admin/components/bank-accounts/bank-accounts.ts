import { Component, OnInit } from '@angular/core';

import { ApiService } from '../services/api.service';
import { Observable } from 'rxjs';
import { bankAccountService } from '../services/bankAccount.service';

export interface BankAccount {
  id: string;
  company_id: string;
  bank_name: string;
  account_number: string;
  currency: string;
}

@Component({
  selector: 'app-bank-accounts',
  standalone: true,
  imports: [],
  templateUrl: './bank-accounts.html',
  styleUrls: ['./bank-accounts.scss'],
})
export class BankAccounts implements OnInit {
  bankAccounts: BankAccount[] = [];
  loading: boolean = false;
  error: string = '';

  constructor(private service: bankAccountService) {}

  ngOnInit(): void {
    this.listarContas();
  }

  listarContas(): void {
    this.loading = true;
    this.error = '';

    this.service.getBankAccounts().subscribe({
      next: (res: BankAccount[]) => {
        this.bankAccounts = res;
        this.loading = false;
      },
      error: (err) => {
        console.error('Erro ao carregar contas:', err);
        this.error = 'Não foi possível carregar as contas bancárias.';
        this.loading = false;
      },
    });
  }
}
