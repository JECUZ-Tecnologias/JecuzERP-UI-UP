import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { PersonalProfile } from '../models/personal-profile.model';

@Injectable({ providedIn: 'root' })
export class PersonalProfileService {

  constructor() { }

  getPersonalProfile(): Observable<PersonalProfile> {
    const data: PersonalProfile = {
      personalInfo: {
        firstName: 'João',
        lastName: 'Ferreira',
        fullName: 'João Manuel Ferreira',
        photoUrl: 'https://randomuser.me/api/portraits/men/32.jpg',
        birthDate: new Date('1990-05-14'),
        gender: 'male',
        nationality: 'Angolana',
        maritalStatus: 'Casado',
        position: 'Analista de Sistemas Sénior',
        department: 'Tecnologia de Informação',
        employeeId: 'JEC-00124',
        hireDate: new Date('2019-03-01')
      },
      identifications: [
        {
          type: 'Bilhete de Identidade',
          number: '004512789LA042',
          issueDate: new Date('2018-06-15'),
          expiryDate: new Date('2028-06-15'),
          issuePlace: 'Luanda'
        },
        {
          type: 'NIF',
          number: '0032456789',
          issueDate: new Date('2015-01-10'),
          expiryDate: new Date('2099-12-31'),
          issuePlace: 'Luanda'
        },
        {
          type: 'Passaporte',
          number: 'N1234567',
          issueDate: new Date('2020-09-01'),
          expiryDate: new Date('2030-09-01'),
          issuePlace: 'Luanda'
        }
      ],
      address: {
        street: 'Rua Amílcar Cabral',
        number: '125',
        neighborhood: 'Bairro Ingombota',
        city: 'Luanda',
        province: 'Luanda',
        country: 'Angola',
        postalCode: '0000-000'
      },
      contacts: [
        { type: 'mobile', value: '+244 923 456 789', isPrimary: true },
        { type: 'phone', value: '+244 222 334 455', isPrimary: false },
        { type: 'email', value: 'joao.ferreira@jecuz.com', isPrimary: true }
      ]
    };
    return of(data).pipe(delay(400));
  }
}
