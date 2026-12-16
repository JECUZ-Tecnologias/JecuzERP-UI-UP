import { Routes } from '@angular/router';
import { Login } from './jecuzAuth/login/login';
import { ForgotPassword } from './jecuzAuth/forgot-password/forgot-password';
import { authGuard } from './core/guards/auth.guard';
import { Home } from './jecuzPortal/home/home';
import { AuthRegister } from './jecuzAuth/auth-register/auth-register';
import { OtpVerify } from './jecuzAuth/otp-verify/otp-verify';
import { LandingPage } from './landing-page/landing-page';

export const routes: Routes = [
  // ===== Landing page pública =====
  { path: '', component: LandingPage, pathMatch: 'full' },

  // ===== Rotas públicas =====
  { path: 'login', component: Login },
  { path: 'forgot-password', component: ForgotPassword },
  { path: 'register', component: AuthRegister },
  { path: 'verify-otp', component: OtpVerify },

  // ===== Home (portal, protegido) =====
  {
    path: 'home',
    component: Home,
    canActivate: [authGuard],
  },

  // ===== Módulos (lazy loading) =====
  {
    path: 'hcm',
    loadChildren: () =>
      import('./modules/jecuzHCM/jecuzHCM.routes').then((m) => m.routes),
  },
  {
    path: 'recons',
    loadChildren: () =>
      import('./modules/jecuzRecons/admin/components/jecuzRecons.routes').then(
        (m) => m.reconsRoutes,
      ),
  },
  {
    path: 'portal',
    loadChildren: () =>
      import('./modules/employeePortal/portal/jecuzEmployeePortal.routes').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'staff-website',
    loadChildren: () =>
      import('./modules/staffWebsite/staff-website.routes').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'stock-management',
    loadChildren: () =>
      import('./modules/jecuzStockManagement/jecuzStockManagement.routes').then(
        (m) => m.stockRoutes,
      ),
  },

  // ===== Fallback =====
  { path: '**', redirectTo: 'login' },
];