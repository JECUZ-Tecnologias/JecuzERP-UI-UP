 import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./payroll').then(m => m.Payroll),
  }
]; 
