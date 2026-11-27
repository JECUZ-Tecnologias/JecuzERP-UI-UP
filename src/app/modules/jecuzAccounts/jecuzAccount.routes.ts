import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth.guard';
import { DashboardAccount } from './admin/dashboard-account/dashboard-account';
import { LayoutAccount } from './admin/layout-account/layout-account';

export const accountRoutes: Routes = [
  {
    path: '',
    component: LayoutAccount,
    canActivate: [authGuard],
    children: [{ path: 'dashboard', component: DashboardAccount }],
  },
];
