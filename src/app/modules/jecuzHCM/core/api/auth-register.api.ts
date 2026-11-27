import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiHttpService } from '../../../../core/api/http/api-http.service';
import { AuthRegisterModel } from '../models/auth-register.model';

@Injectable({
  providedIn: 'root',
})
export class AuthRegisterApi {
  private readonly endpoint = 'v1/auth/register';

  constructor(private readonly apiHttp: ApiHttpService) {}

  register(data: AuthRegisterModel): Observable<unknown> {
    return this.apiHttp.postTo<unknown>('JAIP', this.endpoint, data);
  }
}
