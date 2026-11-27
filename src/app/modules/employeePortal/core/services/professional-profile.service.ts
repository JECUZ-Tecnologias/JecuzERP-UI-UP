import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { ProfessionalProfile } from '../models/professional-profile.model';

@Injectable({ providedIn: 'root' })
export class ProfessionalProfileService {
  getProfessionalProfile(): Observable<ProfessionalProfile> {
    const data: ProfessionalProfile = {
      contract: {
        type: 'Contrato sem termo',
        category: 'Técnico Superior',
        level: 'Nível 4 — Sénior',
        startDate: new Date('2019-03-01'),
        weeklyHours: 40,
        status: 'active'
      },
      position: {
        currentPosition: 'Analista de Sistemas Sénior',
        department: 'Tecnologia de Informação',
        manager: 'Eng.ª Maria Silva',
        managerPosition: 'Diretora de TI',
        workLocation: 'Sede — Luanda',
        workSchedule: 'Segunda a Sexta, 08h00 — 17h00',
        costCenter: 'CC-TI-001'
      },
      progressHistory: [
        {
          date: new Date('2023-01-15'),
          fromPosition: 'Analista de Sistemas',
          toPosition: 'Analista de Sistemas Sénior',
          type: 'promotion',
          notes: 'Promoção por mérito e avaliação de desempenho excecional.'
        },
        {
          date: new Date('2021-06-01'),
          fromPosition: 'Programador Sénior',
          toPosition: 'Analista de Sistemas',
          type: 'progression',
          notes: 'Progressão de carreira após conclusão de certificação.'
        },
        {
          date: new Date('2019-03-01'),
          fromPosition: '—',
          toPosition: 'Programador Sénior',
          type: 'adjustment',
          notes: 'Admissão na empresa.'
        }
      ]
    };
    return of(data).pipe(delay(400));
  }
}
