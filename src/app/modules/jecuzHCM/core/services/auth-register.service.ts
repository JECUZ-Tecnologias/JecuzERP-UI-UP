import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthRegisterApi } from '../api/auth-register.api';
import { AuthRegisterModel } from '../models/auth-register.model';

@Injectable({
  providedIn: 'root',
})
export class AuthRegisterService {
  constructor(private api: AuthRegisterApi) {}

  register(data: AuthRegisterModel): Observable<any> {
    // Tratamentos pré-envio opcionais (ex: trim de strings)
    const payload: AuthRegisterModel = {
      ...data,
      firstName: data.firstName.trim(),
      lastName: data.lastName.trim(),
      email: data.email.trim().toLowerCase(),
      userName: data.userName.trim(),
      companyName: data.companyName.trim(),
      companyAcronym: data.companyAcronym.trim(),
      companyFullName: data.companyFullName.trim(),
      taxIdNumber: data.taxIdNumber.trim(),
    };

    return this.api.register(payload);
  }
}
