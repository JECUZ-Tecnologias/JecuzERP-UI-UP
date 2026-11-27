import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { BankProfile } from '../models/bank-profile.model';

@Injectable({ providedIn: 'root' })
export class BankProfileService {
  getBankProfile(): Observable<BankProfile> {
    const data: BankProfile = {
      primaryAccount: {
        bankName: 'Banco Angolano de Investimentos (BAI)',
        iban: 'AO06 0040 0000 1234 5678 9012 3',
        accountNumber: '0040 0000 1234 5678 9012 3',
        holderName: 'João Manuel Ferreira',
        branch: 'Agência Luanda — Maianga',
        swift: 'BAIPAOLU',
        isPrimary: true
      },
      changeHistory: [
        {
          date: new Date('2024-02-10'),
          action: 'Atualização de IBAN',
          description: 'Alteração do IBAN após migração de agência.'
        },
        {
          date: new Date('2021-09-05'),
          action: 'Atualização de dados',
          description: 'Confirmação anual dos dados bancários.'
        },
        {
          date: new Date('2019-03-01'),
          action: 'Registo inicial',
          description: 'Dados bancários registados na admissão.'
        }
      ],
      lastUpdated: new Date('2024-02-10')
    };
    return of(data).pipe(delay(400));
  }
}
