import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth.guard';
import { DashboardVata } from './admin/dashboard/dashboard';
import { LayoutVata } from './admin/layout-vata/layout-vata';
import { SidebarVata } from './admin/sidebar/sidebar';
import { MenuVata } from './admin/menu-vata/menu-vata';

export const vataRoutes: Routes = [
  {
    path: '',
    component: LayoutVata,
    canActivate: [authGuard],
    children: [
      { path: 'dashboard', component: DashboardVata },
      { path: 'sidebar', component: SidebarVata },
      { path: 'menu', component: MenuVata },
    ],
  },
];
