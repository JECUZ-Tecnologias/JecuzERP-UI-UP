import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { DependentProfile } from '../models/dependent.model';

@Injectable({ providedIn: 'root' })
export class DependentService {

  constructor() { }

  getDependentProfile(): Observable<DependentProfile> {
    const data: DependentProfile = {
      dependents: [
        {
          id: 1,
          fullName: 'Ana Sofia Ferreira',
          relationship: 'filha',
          birthDate: new Date('2015-08-22'),
          gender: 'female',
          nif: '0039876543',
          fiscalDependent: true,
          healthInsurance: true,
          photoUrl: 'https://randomuser.me/api/portraits/kids/1.jpg'
        },
        {
          id: 2,
          fullName: 'Miguel André Ferreira',
          relationship: 'filho',
          birthDate: new Date('2019-02-14'),
          gender: 'male',
          nif: '0041234567',
          fiscalDependent: true,
          healthInsurance: true,
          photoUrl: 'https://randomuser.me/api/portraits/kids/2.jpg'
        },
        {
          id: 3,
          fullName: 'Carla Maria Silva',
          relationship: 'conjuge',
          birthDate: new Date('1992-11-03'),
          gender: 'female',
          nif: '0028765432',
          fiscalDependent: false,
          healthInsurance: true,
          photoUrl: 'https://randomuser.me/api/portraits/women/44.jpg'
        }
      ],
      maxAllowed: 5
    };
    return of(data).pipe(delay(400));
  }
}