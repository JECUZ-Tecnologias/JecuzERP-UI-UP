import { Routes } from '@angular/router';
import { authGuard } from '../../../../core/guards/auth.guard';
import { LayoutRecons } from './layout/layout';
import { DashboardRecons } from './dashboard/dashboard';
import { Transacoes } from './transacoes/transacoes';
import { Relatorios } from './relatorios/relatorios';
// import { Cards } from './cards/cards';
import { Match } from './match/match';
import { Reconciliacoes } from './reconciliacoes/reconciliacoes';
import { User } from './user/user';
import { Configuracoes } from './configuracoes/configuracoes';
import { Perfil } from './perfil/perfil';
import { Aml } from './aml/aml';
import { BankAccounts } from './bank-accounts/bank-accounts';

export const reconsRoutes: Routes = [
  {
    path: '',
    component: LayoutRecons,
    canActivate: [authGuard],
    children: [
      { path: 'dashboard', component: DashboardRecons },
      { path: 'transacoes', component: Transacoes },
      { path: 'relatorios', component: Relatorios },
      // { path: 'cards', component: Cards },
      { path: 'reconciliacoes', component: Reconciliacoes },
      { path: 'match', component: Match },
      // { path: 'match/perfect', component: PerfectMatch },
      // { path: 'match/split', component: SplitMatch },
      // { path: 'match/partial', component: PartialMatch },
      // { path: 'match/merge', component: MergeMatch },
      // { path: 'match/bank-fee', component: BankMatch },
      { path: 'perfis', component: Perfil },
      { path: 'users', component: User },
      { path: 'configuracoes', component: Configuracoes },
      { path: 'aml', component: Aml },
      { path: 'bank-accounts', component: BankAccounts },
    ],
  },
];
